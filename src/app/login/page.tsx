export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-peach/30 py-20 px-4">
       <div className="bg-white w-full max-w-md rounded-[50px] p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold via-maroon to-gold"></div>
          
          <div className="text-center mb-10">
             <h2 className="text-3xl font-black text-maroon mb-2">Welcome Back</h2>
             <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">Login to your DigiBullion account</p>
          </div>

          <form className="flex flex-col gap-6">
             <div className="flex flex-col gap-2">
                <label className="text-maroon font-bold text-sm ml-2">Mobile Number</label>
                <div className="flex gap-2">
                   <div className="bg-gray-50 border border-gray-100 rounded-2xl px-4 flex items-center font-bold text-maroon">+91</div>
                   <input type="tel" placeholder="Enter Mobile Number" className="flex-1 bg-gray-50 border border-gray-100 rounded-2xl p-4 outline-none focus:border-gold transition-all font-bold" />
                </div>
             </div>

             <button className="bg-maroon hover:bg-maroon-light text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-maroon/20 text-lg">
                GET OTP
             </button>

             <div className="relative my-4">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-4 text-gray-400 font-bold">Or continue with</span></div>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-3 border-2 border-gray-50 p-4 rounded-2xl hover:border-gold/20 transition-all">
                   <div className="w-6 h-6 bg-red-500 rounded-full"></div>
                   <span className="font-bold text-gray-600">Google</span>
                </button>
                <button className="flex items-center justify-center gap-3 border-2 border-gray-50 p-4 rounded-2xl hover:border-gold/20 transition-all">
                   <div className="w-6 h-6 bg-blue-600 rounded-full"></div>
                   <span className="font-bold text-gray-600">Facebook</span>
                </button>
             </div>

             <p className="text-center text-gray-500 font-medium text-sm mt-6">
                Don't have an account? <span className="text-gold font-bold cursor-pointer">Sign Up</span>
             </p>
          </form>
       </div>
    </div>
  );
}
