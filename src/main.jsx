import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { CalendarDays, Award, ShieldCheck, Globe, ArrowRight, Flower2, Flame, Footprints, BookOpen, Menu, X, Mail, LockKeyhole, Eye, EyeOff, Facebook, UserRound, UsersRound } from "lucide-react";
import "./styles.css";

const services = [
  { name: "গৃহপ্রবেশ পূজা", icon: Flower2 },
  { name: "সত্যনারায়ণ পূজা", icon: BookOpen },
  { name: "বিবাহ অনুষ্ঠান", icon: Flame },
  { name: "নামকরণ সংস্কার", icon: Footprints },
  { name: "উপনয়ন (পৈতে)", icon: Award },
  { name: "বিভিন্ন পূজা ও হোম", icon: Flame },
];

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="অনলাইন পুরোহিত সেবা">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <path d="M24 6c-1 7-7 8-7 13 0 4 3 7 7 7s7-3 7-7c0-5-6-6-7-13Z"/>
          <path d="M10 38h28M14 34h20l-2-8H16l-2 8Zm4-8 6-7 6 7"/>
          <circle cx="24" cy="17" r="3"/><path d="M7 41h34"/>
        </svg>
      </span>
      <span>অনলাইন<br/>পুরোহিত সেবা</span>
    </Link>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="header">
      <Brand />
      <nav id="primary-navigation" className={menuOpen ? "nav nav-open" : "nav"}>
        <a className="active" href="#home" onClick={() => setMenuOpen(false)}>প্রথম পাতা</a>
        <a href="#services" onClick={() => setMenuOpen(false)}>সেবা সমূহ</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>পুরোহিতগণ</a>
        <a href="#how" onClick={() => setMenuOpen(false)}>কিভাবে বুক করবেন</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>যোগাযোগ</a>
        <div className="nav-mobile-actions">
          <Link className="btn btn-outline small" to="/login" onClick={() => setMenuOpen(false)}>Log In</Link>
          <Link className="btn small" to="/register" onClick={() => setMenuOpen(false)}>Register</Link>
        </div>
      </nav>
      <div className="header-actions">
        <span className="language"><Globe size={21}/><b>BN</b><span className="chevron">⌄</span></span>
        <Link className="btn btn-outline small" to="/login">Log In</Link>
        <Link className="btn small" to="/register">Register</Link>
        <button className="mobile-menu" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(value => !value)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}

function Landing() {
  const navigate = useNavigate();
  return (
    <>
      <Header/>
      <main>
        <section className="hero" id="home">
          <div className="hero-festive" aria-hidden="true"><span className="garland garland-a"/><span className="garland garland-b"/><span className="petal petal-a"/><span className="petal petal-b"/><span className="petal petal-c"/><span className="petal petal-d"/><span className="petal petal-e"/></div>
          <div className="hero-copy">
            <h1>এখন ঘরে বসেই<br/>বুক করুন অভিজ্ঞ পুরোহিত</h1>
            <p className="hero-sub">আপনার যে কোনো পূজা, হোম, সংস্কার বা ধর্মীয় অনুষ্ঠানের জন্য<br className="desktop"/> সহজেই অনলাইনে পুরোহিত বুক করুন।</p>
            <button className="btn hero-btn" onClick={() => navigate("/register")}>এখনই বুক করুন <ArrowRight size={22}/></button>
          </div>
          <div className="hero-art" role="img" aria-label="ঐতিহ্যবাহী পূজার সজ্জা"></div>
        </section>

        <section className="trust-strip" id="about">
          <div><CalendarDays/><span>সহজ অনলাইন বুকিং</span></div>
          <div><Award/><span>অভিজ্ঞ ও বিশ্বস্ত পুরোহিত</span></div>
          <div><ShieldCheck/><span>নিরাপদ ও নির্ভরযোগ্য সেবা</span></div>
        </section>

        <section className="services section" id="services">
          <div className="section-petals" aria-hidden="true"><span className="petal petal-f"/><span className="petal petal-g"/><span className="petal petal-h"/><span className="floral-corner floral-left"/><span className="floral-corner floral-right"/></div>
          <div className="section-title"><span className="ornament left"></span><h2>আমাদের সেবা সমূহ</h2><span className="ornament right"></span></div>
          <div className="service-grid">
            {services.map(({name, icon: Icon}) => (
              <button className="service-card" key={name} onClick={() => navigate("/register")}>
                <div className="service-icon"><Icon size={49} strokeWidth={1.6}/></div>
                <h3>{name}</h3>
              </button>
            ))}
          </div>
          <button className="btn btn-outline view-all" onClick={() => navigate("/register")}>সব সেবা দেখুন <ArrowRight size={19}/></button>
        </section>

        <section className="how section" id="how">
          <h2>মাত্র কয়েকটি ধাপেই বুকিং</h2>
          <div className="steps">
            <div><b>১</b><h3>সেবা নির্বাচন করুন</h3><p>আপনার অনুষ্ঠানের ধরন বেছে নিন</p></div>
            <div><b>২</b><h3>তারিখ ও ঠিকানা দিন</h3><p>অনুষ্ঠানের সুবিধাজনক সময় জানান</p></div>
            <div><b>৩</b><h3>বুকিং নিশ্চিত করুন</h3><p>পুরোহিতের সঙ্গে বুকিং সম্পূর্ণ করুন</p></div>
          </div>
        </section>
      </main>
      <footer id="contact"><Brand/><p>আপনার প্রতিটি শুভ কাজে পাশে আছি</p><span>© ২০২৬ অনলাইন পুরোহিত সেবা</span></footer>
    </>
  );
}

function AuthPage({register=false}) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  if (!register) return <LoginPage showPassword={showPassword} setShowPassword={setShowPassword} notice={notice} setNotice={setNotice}/>;
  return <RegistrationPage/>;
  /* Legacy single-column form retained below for reference; the route uses RegistrationPage. */
  return (
    <div className="auth-wrap">
      <Link to="/" className="auth-back">← প্রথম পাতায় ফিরে যান</Link>
      <div className="auth-card">
        <div className="auth-symbol">ॐ</div>
        <h1>{register ? "নতুন অ্যাকাউন্ট তৈরি করুন" : "আপনার অ্যাকাউন্টে লগ ইন করুন"}</h1>
        <p>{register ? "অনলাইনে পুরোহিত বুক করতে রেজিস্ট্রেশন করুন" : "আপনার বুকিং দেখতে অ্যাকাউন্টে প্রবেশ করুন"}</p>
        {register && <label>Full Name<input type="text" placeholder="Enter your full name"/></label>}
        <label>Email Address<input type="email" placeholder="Enter your email"/></label>
        {register && <label>Phone Number<input type="tel" placeholder="Enter your phone number"/></label>}
        <label>Password<input type="password" placeholder="Enter your password"/></label>
        {register && <label>Confirm Password<input type="password" placeholder="Confirm your password"/></label>}
        {!register && <a className="forgot" href="#forgot">Forgot password?</a>}
        <button className="btn auth-submit" onClick={() => navigate("/")}>{register ? "Register" : "Log In"}</button>
        <div className="auth-switch">{register ? "Already have an account?" : "Do not have an account?"} <Link to={register ? "/login" : "/register"}>{register ? "Log In" : "Register"}</Link></div>
      </div>
    </div>
  );
}

function RegistrationPage() {
  const [showPassword,setShowPassword] = useState(false);
  const [showConfirm,setShowConfirm] = useState(false);
  const [notice,setNotice] = useState("");
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get("password") !== data.get("confirmPassword")) { setNotice("Passwords do not match. Please check both fields."); return; }
    setNotice("Demo registration: account creation is not connected yet.");
  };
  const field = (label,placeholder,Icon,type="text",name=label.toLowerCase().replaceAll(" ",""),wide=false) => <label className={`register-field${wide?" field-wide":""}`} key={name}><span><Icon size={21}/>{label} <b>*</b></span><input required type={type} name={name} placeholder={placeholder} minLength={type==="password"?8:undefined} autoComplete={name==="fullname"?"name":name==="phonenumber"?"tel":name==="emailaddress"?"email":undefined}/></label>;
  return <><Header/><main className="register-page">
    <RegistrationWatermarks/>
    <div className="register-petals" aria-hidden="true"><span className="petal rp-a"/><span className="petal rp-b"/><span className="petal rp-c"/><span className="petal rp-d"/><span className="reg-garland rg-a"/><span className="reg-garland rg-b"/></div>
    <section className="register-branding">
      <Brand/><h1>নতুন অ্যাকাউন্ট<br/>তৈরি করুন</h1>
      <p>সহজ কয়েকটি ধাপে রেজিস্ট্রেশন করে<br/>অনলাইনে পুরোহিত সেবা বুক করুন।</p>
      <div className="register-benefits"><div><CalendarDays/><span>দ্রুত<br/>রেজিস্ট্রেশন</span></div><div><ShieldCheck/><span>নিরাপদ<br/>তথ্য</span></div><div><UsersRound/><span>নির্ভরযোগ্য<br/>পুরোহিত সেবা</span></div></div>
      <div className="register-puja" role="img" aria-label="Traditional puja kalash, diya, flowers and sacred books"/><span className="register-temple" aria-hidden="true">♙</span>
    </section>
    <section className="register-card">
      <div className="register-corner corner-tl"/><div className="register-corner corner-tr"/><div className="register-corner corner-bl"/><div className="register-corner corner-br"/>
      <div className="register-lotus"><Flower2 size={47} fill="currentColor" strokeWidth={1.3}/></div>
      <div className="register-title"><span/><h2>Create Account</h2><span/></div>
      <p className="register-subtitle">Join Online Purohit Service and book your Purohit easily</p>
      <form onSubmit={submit} className="register-form">
        {field("Full Name","Enter your full name",UserRound,"text","fullname")}{field("Phone Number","Enter your phone number",UserRound,"tel","phonenumber")}
        {field("Email Address","Enter your email",Mail,"email","emailaddress",true)}
        <label className="register-field"><span><LockKeyhole size={21}/>Password <b>*</b></span><div className="register-password"><input required minLength={8} name="password" type={showPassword?"text":"password"} placeholder="Create a password" autoComplete="new-password"/><button type="button" onClick={()=>setShowPassword(!showPassword)} aria-label={showPassword?"Hide password":"Show password"}>{showPassword?<EyeOff/>:<Eye/>}</button></div></label>
        <label className="register-field"><span><LockKeyhole size={21}/>Confirm Password <b>*</b></span><div className="register-password"><input required minLength={8} name="confirmPassword" type={showConfirm?"text":"password"} placeholder="Re-enter your password" autoComplete="new-password"/><button type="button" onClick={()=>setShowConfirm(!showConfirm)} aria-label={showConfirm?"Hide confirm password":"Show confirm password"}>{showConfirm?<EyeOff/>:<Eye/>}</button></div></label>
        <label className="register-terms"><input required type="checkbox" name="terms"/><span>I agree to the <a href="#terms" onClick={e=>{e.preventDefault();setNotice("Terms & Conditions are not published in this demo yet.")}}>Terms &amp; Conditions</a> and <a href="#privacy" onClick={e=>{e.preventDefault();setNotice("Privacy Policy is not published in this demo yet.")}}>Privacy Policy</a></span></label>
        <button className="register-submit" type="submit">Register Now <ArrowRight size={25}/></button>
      </form>
      <div className="register-divider"><span/>Or sign up with<span/></div>
      <div className="register-social"><button type="button" onClick={()=>setNotice("Google sign-up is not connected yet.")}><b className="google-g">G</b>Google</button><button type="button" onClick={()=>setNotice("Facebook sign-up is not connected yet.")}><Facebook size={22} fill="#1877f2" color="#1877f2"/>Facebook</button></div>
      {notice&&<p className="register-notice" role="status">{notice}</p>}
      <p className="register-login">Already have an account? <Link to="/login">Log In</Link></p>
    </section>
  </main></>;
}

function RegistrationWatermarks() {
  return <div className="register-watermarks" aria-hidden="true">
    <svg className="watermark-mandala" viewBox="0 0 240 240" fill="none">
      <circle cx="120" cy="120" r="103"/><circle cx="120" cy="120" r="82"/><circle cx="120" cy="120" r="58"/>
      <path d="M120 17c14 22 14 43 0 62-14-19-14-40 0-62Zm0 144c14 19 14 40 0 62-14-22-14-43 0-62ZM17 120c22-14 43-14 62 0-19 14-40 14-62 0Zm144 0c19-14 40-14 62 0-22 14-43 14-62 0Z"/>
      <path d="M47 47c27 5 43 21 48 48-27-5-43-21-48-48Zm98 98c27 5 43 21 48 48-27-5-43-21-48-48ZM193 47c-5 27-21 43-48 48 5-27 21-43 48-48ZM95 145c-5 27-21 43-48 48 5-27 21-43 48-48Z"/>
      {Array.from({length: 16}, (_, i) => <path key={i} d="M120 27v12" transform={`rotate(${i * 22.5} 120 120)`}/>)}
      <circle cx="120" cy="120" r="24"/><circle cx="120" cy="120" r="8"/>
    </svg>
    <svg className="watermark-lotus" viewBox="0 0 260 300" fill="none">
      <path d="M130 262c-53 0-94-27-111-68 41 0 73 12 111 39 38-27 70-39 111-39-17 41-58 68-111 68Z"/>
      <path d="M130 228c-40-27-61-59-61-97 34 17 54 42 61 77 7-35 27-60 61-77 0 38-21 70-61 97Z"/>
      <path d="M130 208c-22-39-24-78 0-117 24 39 22 78 0 117Zm-13-2C78 183 55 150 51 107c40 12 63 38 73 77Zm26 0c39-23 62-56 66-99-40 12-63 38-73 77Z"/>
      <path d="M39 279h182M58 291h144M130 91V35m-16 21 16-21 16 21"/>
      <circle cx="130" cy="35" r="8"/>
    </svg>
  </div>;
}

function LoginPage({showPassword,setShowPassword,notice,setNotice}) {
  return <main className="login-page">
    <div className="login-artwork-watermark" aria-hidden="true"/>
    <span className="login-mandala mandala-one"/><span className="login-mandala mandala-two"/><span className="login-bell" aria-hidden="true">♧</span>
    <section className="login-brand-panel">
      <div className="login-arch">
        <Brand/>
        <h1>আপনার অ্যাকাউন্টে<br/>লগ ইন করুন</h1>
        <p>পূজা, হোম, সংস্কারসহ সব ধর্মীয় অনুষ্ঠানের জন্য<br className="desktop"/> অনলাইনে পুরোহিত বুক করুন।</p>
        <div className="login-puja-art" role="img" aria-label="Traditional puja kalash, flowers and diya"/>
      </div>
    </section>
    <section className="login-card">
      <div className="login-lotus"><Flower2 size={46} fill="currentColor" strokeWidth={1.4}/></div>
      <div className="login-title-row"><span/><h2>Log In</h2><span/></div>
      <p className="login-subtitle">Enter your details to access your account</p>
      <form onSubmit={e=>{e.preventDefault();setNotice("Demo sign-in: authentication is not connected yet.")}}>
        <label className="login-label"><span><Mail size={19}/>Email Address</span><input required type="email" placeholder="Enter your email"/></label>
        <label className="login-label"><span><LockKeyhole size={19}/>Password</span><div className="login-password"><input required type={showPassword?"text":"password"} placeholder="Enter your password"/><button type="button" aria-label={showPassword?"Hide password":"Show password"} onClick={()=>setShowPassword(!showPassword)}>{showPassword?<EyeOff size={20}/>:<Eye size={20}/>}</button></div></label>
        <div className="login-options"><label className="remember"><input type="checkbox"/>Remember me</label><a href="#forgot" onClick={e=>{e.preventDefault();setNotice("Password recovery is not connected yet.")}}>Forgot Password?</a></div>
        <button className="login-submit" type="submit">Log In <ArrowRight size={25}/></button>
      </form>
      <div className="login-divider"><span/>or continue with<span/></div>
      <div className="login-social"><button type="button" onClick={()=>setNotice("Google sign-in is not connected yet.")}><b className="google-g">G</b>Google</button><button type="button" onClick={()=>setNotice("Facebook sign-in is not connected yet.")}><Facebook size={22} fill="#1877f2" color="#1877f2"/>Facebook</button></div>
      {notice&&<p className="login-notice" role="status">{notice}</p>}
      <p className="login-register">Don't have an account? <Link to="/register">Register</Link></p>
    </section>
  </main>
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing/>}/>
        <Route path="/login" element={<AuthPage/>}/>
        <Route path="/register" element={<AuthPage register/>}/>
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(<App/>);
