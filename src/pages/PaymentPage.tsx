import { ArrowLeft, Lock, Phone, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { API_BASE_URL } from '../config/constants';

export default function PaymentPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'waiting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [phoneError, setPhoneError] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'pro' | 'partner'>('pro');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [networkProvider, setNetworkProvider] = useState<'MTN' | 'AIRTEL'>('MTN');
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Cleanup interval when component unmounts
  useEffect(() => {
    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
        pollingIntervalRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const planParam = searchParams.get('plan');
    if (planParam === 'free' || planParam === 'pro' || planParam === 'partner') {
      setSelectedPlan(planParam);
    }
  }, [searchParams]);

  const plans = {
    free: { name: 'Free', price: 0, billing: 'forever', features: '1 published app' },
    pro: { name: 'Pro', price: 25000, billing: 'month', features: 'Unlimited apps' },
    partner: { name: 'Partner', price: 300000, billing: 'year', features: 'Custom solutions' }
  };

  const currentPlan = plans[selectedPlan];

  const handleMobilePayment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (currentPlan.price > 0 && !phoneNumber.trim()) {
      setPhoneError(true);
      setErrorMessage('⚠️ Phone number is required to process payment');
      return;
    }

    setPhoneError(false);
    setIsProcessing(true);
    setErrorMessage('');

    try {
      const token = localStorage.getItem('accessToken');
      
      // For free plans, only need to activate without payment
      if (currentPlan.price === 0) {
        const response = await fetch(`${API_BASE_URL}/payments/initiate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({
            planName: currentPlan.name,
            phoneNumber: 'free-plan',
          }),
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.message || 'Failed to activate free plan');
        }

        await response.json();
        setPaymentStatus('success');
        setTimeout(() => navigate('/'), 2000);
        return;
      }

      // Call backend to initiate payment for paid plans
      const response = await fetch(`${API_BASE_URL}/payments/initiate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          planName: currentPlan.name,
          phoneNumber: phoneNumber,
          provider: networkProvider,  // Add network provider
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to initiate payment');
      }

      const responseData = await response.json();
      
      if (responseData?.data) {
        const { paymentId, transactionId } = responseData.data;
        setPaymentStatus('waiting');
        setIsProcessing(false);

        // Poll for payment verification every 2 seconds for 3 minutes
        let attempts = 0;
        pollingIntervalRef.current = setInterval(async () => {
          attempts++;
          if (attempts > 90) { // 90 * 2 = 180 seconds = 3 minutes
            if (pollingIntervalRef.current) {
              clearInterval(pollingIntervalRef.current);
              pollingIntervalRef.current = null;
            }
            setPaymentStatus('error');
            setErrorMessage('Payment verification timeout. Please check your transaction status.');
            return;
          }

          try {
            const verifyResponse = await fetch(`${API_BASE_URL}/payments/verify`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              },
              body: JSON.stringify({
                transactionId: transactionId || paymentId,
              }),
            });

            if (verifyResponse.ok) {
              const verifyData = await verifyResponse.json();
              const status = verifyData?.data?.status;

              if (status === 'COMPLETED') {
                if (pollingIntervalRef.current) {
                  clearInterval(pollingIntervalRef.current);
                  pollingIntervalRef.current = null;
                }
                setPaymentStatus('success');
                setTimeout(() => navigate('/'), 3000);
                return;
              } else if (status === 'CANCELLED') {
                if (pollingIntervalRef.current) {
                  clearInterval(pollingIntervalRef.current);
                  pollingIntervalRef.current = null;
                }
                setErrorMessage('❌ You cancelled the payment on your phone. Please try again to complete your purchase.');
                setPaymentStatus('error');
                return;
              } else if (status === 'FAILED') {
                if (pollingIntervalRef.current) {
                  clearInterval(pollingIntervalRef.current);
                  pollingIntervalRef.current = null;
                }
                setErrorMessage('Payment failed. Please verify your phone number and try again.');
                setPaymentStatus('error');
                return;
              }
            }
          } catch (error) {
            // Continue polling
            console.error('Polling error:', error);
          }
        }, 2000);
      }
    } catch (error: Error | unknown) {
      setIsProcessing(false);
      setPaymentStatus('error');
      const message = error instanceof Error ? error.message : 'Failed to initiate payment. Please try again.';
      setErrorMessage(message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-4 sm:py-8 md:py-12 px-3 sm:px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate('/pricing')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4 sm:mb-6 md:mb-8 transition-colors text-xs sm:text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5 mr-2" />
          Back to Pricing
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-3 sm:p-4 md:p-6 lg:p-8">
              <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-0.5 sm:mb-1 md:mb-2">Complete Your Purchase</h1>
              <p className="text-xs sm:text-sm md:text-base text-gray-600 mb-4 sm:mb-6 md:mb-8">Secure payment processing via PayPack</p>

              {paymentStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-2.5 sm:p-3 md:p-4 lg:p-6 mb-4 sm:mb-6 md:mb-8 flex gap-2 sm:gap-3">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-green-900 text-xs sm:text-sm md:text-base">Payment Successful!</h3>
                    <p className="text-xs text-green-700 mt-1">Your subscription is now active. Redirecting...</p>
                  </div>
                </div>
              )}

              {paymentStatus === 'waiting' && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-2.5 sm:p-3 md:p-4 lg:p-6 mb-4 sm:mb-6 md:mb-8 flex gap-2 sm:gap-3">
                  <Loader className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-blue-600 flex-shrink-0 mt-0.5 animate-spin" />
                  <div>
                    <h3 className="font-semibold text-blue-900 text-xs sm:text-sm md:text-base">Payment Pending</h3>
                    <p className="text-xs text-blue-700 mt-1">Check your phone for the payment prompt. We're verifying your transaction...</p>
                  </div>
                </div>
              )}

              {paymentStatus === 'error' && errorMessage && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-2.5 sm:p-3 md:p-4 lg:p-6 mb-4 sm:mb-6 md:mb-8">
                  <div className="flex gap-2 sm:gap-3">
                    <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-red-900 text-xs sm:text-sm md:text-base">Payment Failed</h3>
                      <p className="text-xs text-red-700 mt-1">{errorMessage}</p>
                      <button
                        onClick={async () => {
                          // Re-initiate payment automatically with same phone number
                          setErrorMessage('');
                          setIsProcessing(true);
                          
                          try {
                            const token = localStorage.getItem('accessToken');
                            const response = await fetch(`${API_BASE_URL}/payments/initiate`, {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${token}`,
                              },
                              body: JSON.stringify({
                                planName: currentPlan.name,
                                phoneNumber: phoneNumber,
                              }),
                            });

                            if (!response.ok) {
                              const error = await response.json();
                              throw new Error(error.message || 'Failed to initiate payment');
                            }

                            const responseData = await response.json();
                            
                            if (responseData?.data) {
                              const { paymentId, transactionId } = responseData.data;
                              setPaymentStatus('waiting');
                              setIsProcessing(false);

                              // Poll for payment verification every 2 seconds for 3 minutes
                              let attempts = 0;
                              pollingIntervalRef.current = setInterval(async () => {
                                attempts++;
                                if (attempts > 90) { // 90 * 2 = 180 seconds = 3 minutes
                                  if (pollingIntervalRef.current) {
                                    clearInterval(pollingIntervalRef.current);
                                    pollingIntervalRef.current = null;
                                  }
                                  setPaymentStatus('error');
                                  setErrorMessage('Payment verification timeout. Please check your transaction status.');
                                  return;
                                }

                                try {
                                  const verifyResponse = await fetch(`${API_BASE_URL}/payments/verify`, {
                                    method: 'POST',
                                    headers: {
                                      'Content-Type': 'application/json',
                                      'Authorization': `Bearer ${token}`,
                                    },
                                    body: JSON.stringify({
                                      transactionId: transactionId || paymentId,
                                    }),
                                  });

                                  if (verifyResponse.ok) {
                                    const verifyData = await verifyResponse.json();
                                    const status = verifyData?.data?.status;

                                    if (status === 'COMPLETED') {
                                      if (pollingIntervalRef.current) {
                                        clearInterval(pollingIntervalRef.current);
                                        pollingIntervalRef.current = null;
                                      }
                                      setPaymentStatus('success');
                                      setTimeout(() => navigate('/'), 3000);
                                      return;
                                    } else if (status === 'CANCELLED') {
                                      if (pollingIntervalRef.current) {
                                        clearInterval(pollingIntervalRef.current);
                                        pollingIntervalRef.current = null;
                                      }
                                      setErrorMessage('❌ You cancelled the payment on your phone. Please try again to complete your purchase.');
                                      setPaymentStatus('error');
                                      return;
                                    } else if (status === 'FAILED') {
                                      if (pollingIntervalRef.current) {
                                        clearInterval(pollingIntervalRef.current);
                                        pollingIntervalRef.current = null;
                                      }
                                      setErrorMessage('Payment failed. Please verify your phone number and try again.');
                                      setPaymentStatus('error');
                                      return;
                                    }
                                  }
                                } catch {
                                  // Continue polling
                                }
                              }, 2000);
                            }
                          } catch (error: Error | unknown) {
                            setIsProcessing(false);
                            setPaymentStatus('error');
                            const message = error instanceof Error ? error.message : 'Failed to initiate payment. Please try again.';
                            setErrorMessage(message);
                          }
                        }}
                        className="mt-3 px-3 py-1.5 sm:px-4 sm:py-2 bg-red-600 text-white text-xs sm:text-sm rounded hover:bg-red-700 transition-colors flex items-center gap-2"
                        disabled={isProcessing}
                      >
                        {isProcessing ? (
                          <>
                            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Sending prompt...
                          </>
                        ) : (
                          <>
                            <Phone className="h-3.5 w-3.5" />
                            Send New Prompt
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {(paymentStatus === 'idle' || paymentStatus === 'error') && (
                <>
                  {/* Plan Selection */}
                  <div className="mb-5 sm:mb-6 md:mb-8">
                    <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-gray-900 mb-2 sm:mb-3 md:mb-4">Select Your Plan</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-2 md:gap-3 lg:gap-4">
                      {Object.entries(plans).map(([key, plan]) => (
                        <button
                          key={key}
                          onClick={() => setSelectedPlan(key as keyof typeof plans)}
                          disabled={isProcessing}
                          className={`p-2 sm:p-2.5 md:p-3 lg:p-4 rounded-lg border-2 transition-all text-left active:scale-95 disabled:opacity-50 ${
                            selectedPlan === key
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-gray-200 bg-white hover:border-gray-300'
                          }`}
                        >
                          <div className="font-semibold text-gray-900 text-xs sm:text-sm md:text-base">{plan.name}</div>
                          <div className="text-xs text-gray-600 mt-0.5">{plan.features}</div>
                          <div className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-blue-600 mt-1">
                            {plan.price === 0 ? 'Free' : `${plan.price.toLocaleString()} RWF`}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">/{plan.billing}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Payment Form */}
                  <form onSubmit={handleMobilePayment} className="border-t pt-5 sm:pt-6 md:pt-8">
                    <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-gray-900 mb-3 sm:mb-4 md:mb-6">Billing Information</h2>

                    <div className="space-y-3 sm:space-y-4 md:space-y-5 mb-5 sm:mb-6 md:mb-8">
                      {/* Network Provider Selection */}
                      {currentPlan.price > 0 && (
                        <div>
                          <label className="block text-xs sm:text-sm font-semibold text-gray-900 mb-2">
                            Select Mobile Network <span className="text-red-600">*</span>
                          </label>
                          <div className="flex gap-3 sm:gap-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                name="provider"
                                value="MTN"
                                checked={networkProvider === 'MTN'}
                                onChange={(e) => setNetworkProvider(e.target.value as 'MTN' | 'AIRTEL')}
                                className="w-4 h-4 cursor-pointer"
                              />
                              <span className="text-xs sm:text-sm text-gray-700">MTN Mobile Money</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                name="provider"
                                value="AIRTEL"
                                checked={networkProvider === 'AIRTEL'}
                                onChange={(e) => setNetworkProvider(e.target.value as 'MTN' | 'AIRTEL')}
                                className="w-4 h-4 cursor-pointer"
                              />
                              <span className="text-xs sm:text-sm text-gray-700">Airtel Money</span>
                            </label>
                          </div>
                        </div>
                      )}

                      {/* Phone Number */}
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-gray-900 mb-1">
                          Phone Number {currentPlan.price > 0 && <span className="text-red-600">*</span>}
                        </label>
                        <input
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => {
                            setPhoneNumber(e.target.value);
                            if (phoneError && e.target.value.trim()) {
                              setPhoneError(false);
                              setErrorMessage('');
                            }
                          }}
                          placeholder="+250 7XX XXX XXX"
                          required={currentPlan.price > 0}
                          className={`w-full px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-2.5 lg:py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-xs sm:text-sm md:text-base disabled:bg-gray-100 ${
                            phoneError ? 'border-red-500 bg-red-50' : 'border-gray-300'
                          }`}
                          disabled={isProcessing || (paymentStatus as string) === 'waiting'}
                        />
                        <p className="text-xs text-gray-600 mt-1">Enter your {networkProvider} phone number to receive payment prompt</p>
                      </div>

                      {currentPlan.price === 0 && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 sm:p-2.5 md:p-3 lg:p-4">
                          <p className="text-xs text-blue-900">
                            <strong>Free Plan:</strong> No payment required. Click the button below to activate immediately.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Security Info */}
                    <div className="flex items-start gap-1.5 sm:gap-2 md:gap-3 mb-5 sm:mb-6 md:mb-8 bg-green-50 border border-green-200 p-2 sm:p-2.5 md:p-3 lg:p-4 rounded-lg">
                      <Lock className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-green-900">
                        Your payment information is secure and encrypted. Powered by PayPack.
                      </p>
                    </div>

                    {/* Terms Agreement */}
                    <div className="flex items-start gap-1.5 sm:gap-2 mb-5 sm:mb-6 md:mb-8">
                      <input type="checkbox" required id="terms" className="mt-1 w-3.5 h-3.5 sm:w-4 sm:h-4 cursor-pointer" disabled={isProcessing} />
                      <label htmlFor="terms" className="text-xs text-gray-700 cursor-pointer">
                        I agree to the <a href="/policies" className="text-blue-600 hover:underline">Terms of Service</a> and <a href="/policies" className="text-blue-600 hover:underline">Privacy Policy</a>
                      </label>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isProcessing || (currentPlan.price > 0 && !phoneNumber.trim())}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 sm:py-2.5 md:py-3 lg:py-4 rounded-lg font-semibold hover:shadow-lg active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm md:text-base flex items-center justify-center gap-2"
                    >
                      {isProcessing || (paymentStatus as string) === 'waiting' ? (
                        <>
                          <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>{(paymentStatus as string) === 'waiting' ? 'Verifying...' : 'Processing...'}</span>
                        </>
                      ) : (
                        <>
                          <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5" />
                          <span>{currentPlan.price === 0 ? 'Activate Free Plan' : `Send ${networkProvider} Prompt (${currentPlan.price.toLocaleString()} RWF)`}</span>
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-3 sm:p-4 md:p-6 lg:p-8 sticky top-2 sm:top-3 md:top-4 lg:top-6">
              <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6">Order Summary</h2>

              {/* Plan Details */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-2 sm:p-2.5 md:p-3 lg:p-4 mb-3 sm:mb-4 md:mb-6">
                <div className="text-xs sm:text-sm text-gray-600 mb-0.5">Plan:</div>
                <div className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900">{currentPlan.name}</div>
                <div className="text-xs text-gray-600 mt-0.5">{currentPlan.features}</div>
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-1 sm:space-y-1.5 md:space-y-2 mb-3 sm:mb-4 md:mb-6 pb-3 sm:pb-4 md:pb-6 border-b">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900 font-semibold">{currentPlan.price.toLocaleString()} RWF</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Tax (0%)</span>
                  <span className="text-gray-900 font-semibold">0 RWF</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Platform Fee</span>
                  <span className="text-gray-900 font-semibold">0 RWF</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-baseline mb-3 sm:mb-4 md:mb-6">
                <span className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold text-gray-900">Total</span>
                <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-blue-600">
                  {currentPlan.price === 0 ? 'Free' : currentPlan.price.toLocaleString()}
                </span>
              </div>
              {currentPlan.price > 0 && <span className="text-xs text-gray-600">RWF</span>}

              {/* Payment Info */}
              <div className="bg-blue-50 rounded-lg p-2 sm:p-2.5 md:p-3 lg:p-4 mt-4 sm:mt-5 md:mt-6 lg:mt-8">
                <h3 className="font-semibold text-gray-900 text-xs sm:text-sm md:text-base mb-2">How It Works</h3>
                <ol className="space-y-1.5 text-xs text-gray-700">
                  {currentPlan.price === 0 ? (
                    <>
                      <li>1. Click "Activate Free Plan"</li>
                      <li>2. Agree to terms</li>
                      <li>3. Subscription activated!</li>
                    </>
                  ) : (
                    <>
                      <li>1. Enter your MTN phone number</li>
                      <li>2. Click "Send MTN Prompt"</li>
                      <li>3. Receive prompt on your phone</li>
                      <li>4. Enter PIN to complete payment</li>
                      <li>5. Subscription activated!</li>
                    </>
                  )}
                </ol>
              </div>

              {/* Plan Benefits */}
              <div className="bg-green-50 rounded-lg p-2 sm:p-2.5 md:p-3 lg:p-4 mt-4 sm:mt-5 md:mt-6">
                <h3 className="font-semibold text-gray-900 text-xs sm:text-sm md:text-base mb-2 sm:mb-2.5 md:mb-3 lg:mb-4">What's Included</h3>
                <ul className="space-y-1 text-xs text-gray-700">
                  {currentPlan.name === 'Free' && (
                    <>
                      <li>✓ 1 published app</li>
                      <li>✓ Basic analytics</li>
                      <li>✓ Community support</li>
                      <li>✓ 1 GB storage</li>
                    </>
                  )}
                  {currentPlan.name === 'Pro' && (
                    <>
                      <li>✓ Unlimited apps</li>
                      <li>✓ Advanced analytics</li>
                      <li>✓ Priority support</li>
                      <li>✓ 20 GB storage</li>
                      <li>✓ 99.5% uptime SLA</li>
                    </>
                  )}
                  {currentPlan.name === 'Partner' && (
                    <>
                      <li>✓ Unlimited apps</li>
                      <li>✓ 24/7 support</li>
                      <li>✓ 100-500 GB storage</li>
                      <li>✓ 99.95% uptime SLA</li>
                      <li>✓ Custom solutions</li>
                    </>
                  )}
                </ul>
              </div>

              {/* Support */}
              <div className="mt-4 sm:mt-5 md:mt-6 lg:mt-8 pt-3 sm:pt-4 md:pt-6 border-t">
                <p className="text-xs text-gray-600 mb-2">Questions?</p>
                <a href="/help" className="text-blue-600 hover:underline text-xs font-semibold block active:opacity-70">
                  Contact Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
