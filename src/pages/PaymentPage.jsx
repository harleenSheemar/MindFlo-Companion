import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaCreditCard,
  FaPaypal,
  FaMobileAlt,
  FaLock,
  FaShieldAlt,
  FaCheckCircle,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

const PaymentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState("");
  const [showCvv, setShowCvv] = useState(false);
  const cvvVisibilityTimeoutRef = useRef(null);

  // Form State
  const [cardData, setCardData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    name: "",
  });

  const [upiId, setUpiId] = useState("");

  const cardNumberDigits = cardData.cardNumber.replace(/\D/g, "");
  const cvvDigits = cardData.cvv.replace(/\D/g, "");
  const formattedCardNumber = cardNumberDigits.replace(/(\d{4})(?=\d)/g, "$1 ");

  const isValidCardNumber = /^\d{16}$/.test(cardNumberDigits);
  const isValidCvv = /^\d{3}$/.test(cvvDigits);
  const isValidName = cardData.name.trim().length >= 2;
  const isValidExpiry = /^(0[1-9]|1[0-2])\/(\d{2})$/.test(cardData.expiryDate);
  const isValidUpi = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(upiId.trim());

  const isExpiryNotInPast = () => {
    if (!isValidExpiry) return false;

    const [monthText, yearText] = cardData.expiryDate.split("/");
    const expiryMonth = Number(monthText);
    const expiryYear = 2000 + Number(yearText);

    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    if (expiryYear > currentYear) return true;
    if (expiryYear === currentYear && expiryMonth >= currentMonth) return true;
    return false;
  };

  const consultationFee = 1500;
  const tax = 270;
  const totalAmount = consultationFee + tax;

  useEffect(() => {
    return () => {
      if (cvvVisibilityTimeoutRef.current) {
        clearTimeout(cvvVisibilityTimeoutRef.current);
      }
    };
  }, []);

  const handleCvvVisibilityToggle = () => {
    if (cvvVisibilityTimeoutRef.current) {
      clearTimeout(cvvVisibilityTimeoutRef.current);
      cvvVisibilityTimeoutRef.current = null;
    }

    if (showCvv) {
      setShowCvv(false);
      return;
    }

    setShowCvv(true);
    cvvVisibilityTimeoutRef.current = setTimeout(() => {
      setShowCvv(false);
      cvvVisibilityTimeoutRef.current = null;
    }, 400);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormError("");

    if (name === "cardNumber") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 16);
      setCardData({ ...cardData, cardNumber: digitsOnly });
      return;
    }

    if (name === "cvv") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 3);
      setCardData({ ...cardData, cvv: digitsOnly });
      return;
    }

    if (name === "expiryDate") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 4);
      const now = new Date();
      const currentMonth = now.getMonth() + 1;
      const currentYearTwoDigits = now.getFullYear() % 100;

      if (digitsOnly.length >= 2) {
        const month = Number(digitsOnly.slice(0, 2));
        if (month < 1 || month > 12) {
          setFormError("Expiry month must be between 01 and 12.");
          return;
        }

        if (digitsOnly.length === 4) {
          const year = Number(digitsOnly.slice(2, 4));
          if (year < currentYearTwoDigits) {
            setFormError("Expiry year cannot be in the past.");
            return;
          }

          if (year === currentYearTwoDigits && month < currentMonth) {
            setFormError("Card expiry date cannot be in the past.");
            return;
          }
        }
      }

      const formatted = digitsOnly.length > 2
        ? `${digitsOnly.slice(0, 2)}/${digitsOnly.slice(2)}`
        : digitsOnly;
      setCardData({ ...cardData, expiryDate: formatted });
      return;
    }

    setCardData({ ...cardData, [name]: value });
  };

  const validatePaymentForm = () => {
    if (!id || id.length < 12) {
      return "Invalid appointment reference.";
    }

    if (paymentMethod === "card") {
      if (!isValidName) return "Cardholder name must be at least 2 characters.";
      if (!isValidCardNumber) return "Card number must be exactly 16 digits.";
      if (!isValidExpiry) return "Enter expiry date in MM/YY format.";
      if (!isExpiryNotInPast()) return "Card expiry date cannot be in the past.";
      if (!isValidCvv) return "CVV must be exactly 3 digits.";
    }

    if (paymentMethod === "upi" && !isValidUpi) {
      return "Enter a valid UPI ID like name@bank.";
    }

    return "";
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (isProcessing) return;
    setFormError("");

    const validationError = validatePaymentForm();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate network delay for realistic UI processing animation
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const res = await fetch(`http://localhost:5000/api/appointments/payment/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentMethod }),
      });

      const data = await res.json();

      if (data.success || res.ok) {
        setIsProcessing(false);
        setIsSuccess(true);

        setTimeout(() => {
          navigate("/appointments/history");
        }, 3000);
      } else {
        setIsProcessing(false);
        setFormError(data.message || "Payment failed!");
      }
    } catch (err) {
      console.error("Payment error:", err);
      setIsProcessing(false);
      setFormError("A network error occurred. Please try again.");
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-sm w-full text-center animate-in fade-in zoom-in duration-500">
          <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-6 drop-shadow-md" />
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Payment Successful!</h2>
          <p className="text-slate-500 mb-8">Your appointment is confirmed. Redirecting securely to your dashboard...</p>
          <div className="flex justify-center">
            <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-indigo-50 py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">Secure Checkout</h1>
          <p className="text-slate-500 flex items-center justify-center gap-2 font-medium">
            <FaShieldAlt className="text-indigo-500" />
            256-bit Encrypted Transaction
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT: Payment Methods */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Select Payment Method</h2>

                {/* Tabs */}
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod("card");
                      setFormError("");
                    }}
                    className={`flex items-center justify-center gap-3 py-3 px-5 rounded-xl font-semibold transition-all duration-300 flex-1 ${
                      paymentMethod === "card"
                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 ring-2 ring-indigo-600 ring-offset-2"
                        : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    <FaCreditCard /> Credit / Debit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod("upi");
                      setFormError("");
                    }}
                    className={`flex items-center justify-center gap-3 py-3 px-5 rounded-xl font-semibold transition-all duration-300 flex-1 ${
                      paymentMethod === "upi"
                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 ring-2 ring-indigo-600 ring-offset-2"
                        : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    <FaMobileAlt /> UPI App
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod("paypal");
                      setFormError("");
                    }}
                    className={`flex items-center justify-center gap-3 py-3 px-5 rounded-xl font-semibold transition-all duration-300 flex-1 ${
                      paymentMethod === "paypal"
                        ? "bg-blue-500 text-white shadow-md shadow-blue-200 ring-2 ring-blue-500 ring-offset-2"
                        : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    <FaPaypal /> PayPal
                  </button>
                </div>

                {/* Form Rendering Based on Tab */}
                <form onSubmit={handlePaymentSubmit}>
                  {paymentMethod === "card" && (
                    <div className="space-y-5 animate-in slide-in-from-right-4 fade-in duration-300">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Cardholder Name</label>
                        <input
                          type="text"
                          name="name"
                          value={cardData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-colors shadow-sm outline-none"
                          placeholder="Shubham Kumar"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Card Number</label>
                        <div className="relative">
                          <input
                            type="text"
                            name="cardNumber"
                            inputMode="numeric"
                            maxLength="19"
                            value={formattedCardNumber}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 pl-12 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-colors shadow-sm outline-none tracking-widest font-mono"
                            placeholder="0000 0000 0000 0000"
                            required
                          />
                          <FaCreditCard className="absolute left-4 top-3.5 text-slate-400 text-xl" />
                        </div>
                      </div>
                      <div className="flex gap-5">
                        <div className="flex-1">
                          <label className="block text-sm font-semibold text-slate-700 mb-2">Expiry Date</label>
                          <input
                            type="text"
                            name="expiryDate"
                            maxLength="5"
                            value={cardData.expiryDate}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-colors shadow-sm outline-none font-mono"
                            placeholder="MM/YY"
                            required
                          />
                        </div>
                        <div className="flex-1">
                          <label className="block text-sm font-semibold text-slate-700 mb-2">CVV</label>
                          <div className="relative">
                            <input
                              type={showCvv ? "text" : "password"}
                              name="cvv"
                              inputMode="numeric"
                              maxLength="3"
                              value={cardData.cvv}
                              onChange={handleInputChange}
                              className="w-full px-4 py-3 pr-11 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-colors shadow-sm outline-none font-mono tracking-widest"
                              placeholder="•••"
                              required
                            />
                            <button
                              type="button"
                              onClick={handleCvvVisibilityToggle}
                              className="absolute inset-y-0 right-0 px-3 text-slate-500 hover:text-indigo-700"
                              aria-label={showCvv ? "Hide CVV" : "Show CVV"}
                            >
                              {showCvv ? <FaEyeSlash /> : <FaEye />}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "upi" && (
                    <div className="space-y-5 animate-in slide-in-from-right-4 fade-in duration-300">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Virtual Payment Address (UPI ID)</label>
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => {
                            setUpiId(e.target.value);
                            setFormError("");
                          }}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition-colors shadow-sm outline-none"
                          placeholder="yourname@okbank"
                          required
                        />
                      </div>
                      <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl text-indigo-800 text-sm flex gap-3 items-start">
                        <FaMobileAlt className="text-xl mt-0.5" />
                        <p>A payment request will be sent to your UPI app. Please approve it within 5 minutes to complete the booking.</p>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "paypal" && (
                    <div className="space-y-5 animate-in slide-in-from-right-4 fade-in duration-300 text-center py-6">
                      <FaPaypal className="text-6xl text-blue-500 mx-auto mb-4" />
                      <h3 className="font-semibold text-slate-800 text-xl">Pay with PayPal</h3>
                      <p className="text-slate-500 mb-6">You will be redirected to PayPal's secure site to complete your payment.</p>
                    </div>
                  )}
                </form>

                {formError && (
                  <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {formError}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 sticky top-8">
              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-bold text-slate-800 mb-6">Booking Summary</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-slate-600">
                    <span>Consultation Fee</span>
                    <span className="font-semibold">₹{consultationFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Platform Tax (18%)</span>
                    <span className="font-semibold">₹{tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="h-px w-full bg-slate-200 mb-6"></div>

                <div className="flex justify-between items-center mb-8">
                  <span className="text-lg font-bold text-slate-800">Total</span>
                  <span className="text-2xl font-extrabold text-indigo-600">₹{totalAmount.toFixed(2)}</span>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  onClick={handlePaymentSubmit}
                  className={`w-full group font-bold py-4 px-6 rounded-xl text-white transition-all duration-300 shadow-xl flex items-center justify-center gap-2 ${
                    isProcessing
                      ? "bg-indigo-400 cursor-not-allowed"
                      : "bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1 hover:shadow-indigo-300"
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <FaLock className="text-indigo-200 group-hover:text-white transition-colors" />
                      Pay ₹{totalAmount.toFixed(2)} Now
                    </>
                  )}
                </button>

                <p className="text-xs text-center text-slate-400 mt-6 mt-4">
                  By completing this payment, you agree to our Terms of Service and Cancellation Policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;