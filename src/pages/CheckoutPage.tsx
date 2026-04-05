import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, ShieldCheck, CreditCard, Truck, CheckCircle2, ShoppingCart, User, MapPin, Lock } from 'lucide-react';
import { cn } from '../lib/utils';

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'card',
    deliveryMethod: 'digital',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const steps = [
    { id: 1, title: 'Customer Details', icon: User },
    { id: 2, title: 'Delivery & Payment', icon: CreditCard },
    { id: 3, title: 'Confirmation', icon: CheckCircle2 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 pb-32">
      {/* Stepper */}
      <div className="flex items-center justify-center gap-4 mb-12">
        {steps.map((s, i) => (
          <React.Fragment key={s.id}>
            <div className="flex flex-col items-center gap-2">
              <div
                className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center border-2 transition-all",
                  step >= s.id
                    ? "bg-primary border-primary text-background shadow-2xl shadow-primary/20"
                    : "bg-surface border-white/5 text-white/20"
                )}
              >
                <s.icon className="w-5 h-5" />
              </div>
              <span className={cn("text-[10px] font-black uppercase tracking-widest", step >= s.id ? "text-primary" : "text-white/20")}>
                {s.title.split(' ')[0]}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={cn("w-12 h-0.5 rounded-full transition-all", step > s.id ? "bg-primary" : "bg-white/5")} />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {step === 1 && (
            <div className="bg-surface p-8 rounded-[2.5rem] border border-white/5 space-y-8">
              <h2 className="text-2xl font-display font-black text-white uppercase tracking-tighter italic">Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/20 uppercase tracking-widest">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 bg-white/5 border border-white/5 rounded-2xl text-sm text-white focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/20 uppercase tracking-widest">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 bg-white/5 border border-white/5 rounded-2xl text-sm text-white focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    placeholder="Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/20 uppercase tracking-widest">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 bg-white/5 border border-white/5 rounded-2xl text-sm text-white focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/20 uppercase tracking-widest">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 bg-white/5 border border-white/5 rounded-2xl text-sm text-white focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    placeholder="+27 12 345 6789"
                  />
                </div>
              </div>
              <div className="pt-8 border-t border-white/5 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 text-xs font-black text-white/20 hover:text-primary transition-all uppercase tracking-widest">
                  <ChevronLeft className="w-4 h-4" />
                  <span>Browse</span>
                </Link>
                <button
                  onClick={nextStep}
                  className="px-8 py-4 bg-primary text-background font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-primary/90 transition-all shadow-2xl shadow-primary/20"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <div className="bg-surface p-8 rounded-[2.5rem] border border-white/5 space-y-8">
                <h2 className="text-2xl font-display font-black text-white uppercase tracking-tighter italic">Delivery</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => setFormData((prev) => ({ ...prev, deliveryMethod: 'digital' }))}
                    className={cn(
                      "p-6 rounded-3xl border-2 transition-all flex items-start gap-4 text-left",
                      formData.deliveryMethod === 'digital'
                        ? "bg-primary/5 border-primary shadow-2xl shadow-primary/10"
                        : "bg-white/5 border-white/5 hover:border-primary/20"
                    )}
                  >
                    <div className={cn("p-3 rounded-2xl", formData.deliveryMethod === 'digital' ? "bg-primary text-background" : "bg-white/5 text-white/20")}>
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-black text-white uppercase tracking-tighter italic">Digital</h4>
                      <p className="text-[10px] text-white/40 mt-1 font-medium">Instant delivery to email.</p>
                      <p className="text-sm font-black text-tertiary mt-2">FREE</p>
                    </div>
                  </button>
                  <button
                    onClick={() => setFormData((prev) => ({ ...prev, deliveryMethod: 'courier' }))}
                    className={cn(
                      "p-6 rounded-3xl border-2 transition-all flex items-start gap-4 text-left",
                      formData.deliveryMethod === 'courier'
                        ? "bg-primary/5 border-primary shadow-2xl shadow-primary/10"
                        : "bg-white/5 border-white/5 hover:border-primary/20"
                    )}
                  >
                    <div className={cn("p-3 rounded-2xl", formData.deliveryMethod === 'courier' ? "bg-primary text-background" : "bg-white/5 text-white/20")}>
                      <Truck className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-black text-white uppercase tracking-tighter italic">Courier</h4>
                      <p className="text-[10px] text-white/40 mt-1 font-medium">Physical tickets to door.</p>
                      <p className="text-sm font-black text-white mt-2">R120.00</p>
                    </div>
                  </button>
                </div>
              </div>

              <div className="bg-surface p-8 rounded-[2.5rem] border border-white/5 space-y-8">
                <h2 className="text-2xl font-display font-black text-white uppercase tracking-tighter italic">Payment</h2>
                <div className="space-y-4">
                  <button
                    onClick={() => setFormData((prev) => ({ ...prev, paymentMethod: 'card' }))}
                    className={cn(
                      "w-full p-6 rounded-3xl border-2 transition-all flex items-center justify-between",
                      formData.paymentMethod === 'card'
                        ? "bg-primary/5 border-primary shadow-2xl shadow-primary/10"
                        : "bg-white/5 border-white/5 hover:border-primary/20"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn("p-3 rounded-2xl", formData.paymentMethod === 'card' ? "bg-primary text-background" : "bg-white/5 text-white/20")}>
                        <CreditCard className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <h4 className="font-black text-white uppercase tracking-tighter italic">Card</h4>
                        <p className="text-[10px] text-white/40 mt-1 font-medium">Visa, Mastercard, Amex</p>
                      </div>
                    </div>
                    <div className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center", formData.paymentMethod === 'card' ? "border-primary bg-primary" : "border-white/10")}>
                      {formData.paymentMethod === 'card' && <div className="w-2 h-2 bg-background rounded-full" />}
                    </div>
                  </button>
                  <button
                    onClick={() => setFormData((prev) => ({ ...prev, paymentMethod: 'eft' }))}
                    className={cn(
                      "w-full p-6 rounded-3xl border-2 transition-all flex items-center justify-between",
                      formData.paymentMethod === 'eft'
                        ? "bg-primary/5 border-primary shadow-2xl shadow-primary/10"
                        : "bg-white/5 border-white/5 hover:border-primary/20"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn("p-3 rounded-2xl", formData.paymentMethod === 'eft' ? "bg-primary text-background" : "bg-white/5 text-white/20")}>
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <h4 className="font-black text-white uppercase tracking-tighter italic">Instant EFT</h4>
                        <p className="text-[10px] text-white/40 mt-1 font-medium">Direct bank transfer</p>
                      </div>
                    </div>
                    <div className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center", formData.paymentMethod === 'eft' ? "border-primary bg-primary" : "border-white/10")}>
                      {formData.paymentMethod === 'eft' && <div className="w-2 h-2 bg-background rounded-full" />}
                    </div>
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <button
                  onClick={prevStep}
                  className="flex items-center gap-2 text-xs font-black text-white/20 hover:text-primary transition-all uppercase tracking-widest"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={nextStep}
                  className="px-8 py-4 bg-primary text-background font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-primary/90 transition-all shadow-2xl shadow-primary/20 flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>Complete</span>
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bg-surface p-12 rounded-[2.5rem] border border-white/5 text-center space-y-8">
              <div className="w-24 h-24 bg-tertiary/10 text-tertiary rounded-full flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <div>
                <h2 className="text-3xl font-display font-black text-white uppercase tracking-tighter italic mb-4">Confirmed!</h2>
                <p className="text-white/40 max-w-sm mx-auto leading-relaxed font-medium">
                  Thank you for your purchase, {formData.firstName}. Your tickets have been sent to <strong className="text-white">{formData.email}</strong>.
                </p>
              </div>
              <div className="p-8 bg-white/5 rounded-[2rem] border border-white/5 max-w-md mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Order Number</span>
                  <span className="text-sm font-bold text-white">#SAP-2026-8842</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Total Paid</span>
                  <span className="text-lg font-display font-black text-primary uppercase tracking-tighter">R1,450.00</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="w-full sm:w-auto px-8 py-4 bg-primary text-background font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-primary/90 transition-all shadow-2xl shadow-primary/20">
                  Download
                </button>
                <Link
                  to="/"
                  className="w-full sm:w-auto px-8 py-4 bg-surface border border-white/5 text-white font-black text-sm uppercase tracking-widest rounded-2xl hover:border-primary transition-all"
                >
                  Home
                </Link>
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-8">
          <div className="glass p-8 rounded-[2.5rem] border border-white/10 shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <ShoppingCart className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-display font-black text-white uppercase tracking-tighter italic">Summary</h2>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-white/5 rounded-xl overflow-hidden flex-shrink-0">
                    <img src="https://picsum.photos/seed/pulse/100/100" alt="Event" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white line-clamp-1">The South African Pulse Festival</h4>
                    <p className="text-[10px] text-white/20 font-black uppercase tracking-widest">2 x Main Floor Seats</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-white/5 space-y-4">
                <div className="flex items-center justify-between text-xs font-medium text-white/40">
                  <span>Subtotal</span>
                  <span className="text-white">R1,300.00</span>
                </div>
                <div className="flex items-center justify-between text-xs font-medium text-white/40">
                  <span>Service Fee</span>
                  <span className="text-white">R130.00</span>
                </div>
                <div className="flex items-center justify-between text-xs font-medium text-white/40">
                  <span>Delivery</span>
                  <span className="text-white">{formData.deliveryMethod === 'digital' ? 'FREE' : 'R120.00'}</span>
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <span className="text-lg font-display font-black text-white uppercase tracking-tighter">Total</span>
                  <span className="text-2xl font-display font-black text-primary tracking-tighter">
                    R{formData.deliveryMethod === 'digital' ? '1,430.00' : '1,550.00'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-tertiary" />
              <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">
                Secure SSL Encrypted
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
