import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, useNavigate, useSearchParams } from "react-router-dom";
import { CalendarDays, Award, ShieldCheck, Globe, ChevronDown, ArrowRight, Flower2, Flame, Footprints, BookOpen, Menu, X, Mail, LockKeyhole, Eye, EyeOff, Facebook, UserRound, UsersRound } from "lucide-react";
import { I18nProvider, useI18n } from "./i18n.jsx";
import "./styles.css";

const services = [
  { id: "housewarming", nameKey: "service.housewarming", icon: Flower2 },
  { id: "satyanarayan", nameKey: "service.satyanarayan", icon: BookOpen },
  { id: "wedding", nameKey: "service.wedding", icon: Flame },
  { id: "naming", nameKey: "service.naming", icon: Footprints },
  { id: "upanayan", nameKey: "service.upanayan", icon: Award },
  { id: "misc", nameKey: "service.misc", icon: Flame },
];

const newReligiousServices = [
  { id: "shraddha", nameKey: "service.shraddha", descriptionKey: "service.shraddhaDescription", type: "shraddha" },
  { id: "yajna", nameKey: "service.yajna", descriptionKey: "service.yajnaDescription", type: "yajna" },
  { id: "foundation", nameKey: "service.foundation", descriptionKey: "service.foundationDescription", type: "foundation" },
  { id: "post", nameKey: "service.post", descriptionKey: "service.postDescription", type: "post" },
  { id: "vehicle", nameKey: "service.vehicle", descriptionKey: "service.vehicleDescription", type: "vehicle" },
  { id: "annaprashan", nameKey: "service.annaprashan", descriptionKey: "service.annaprashanDescription", type: "annaprashan" },
  { id: "hatekhorhi", nameKey: "service.hatekhorhi", descriptionKey: "service.hatekhorhiDescription", type: "hatekhorhi" },
];

function ServiceIllustration({ type, name }) {
  const { t } = useI18n();
  const common = <><defs><linearGradient id={`service-bg-${type}`} x2="0" y2="1"><stop stopColor="#fff3cf"/><stop offset="1" stopColor="#f8d98c"/></linearGradient><linearGradient id={`service-gold-${type}`} x2="0" y2="1"><stop stopColor="#ffe58a"/><stop offset="1" stopColor="#c98513"/></linearGradient></defs><rect width="640" height="380" rx="24" fill={`url(#service-bg-${type})`}/><path d="M0 292 Q150 245 310 286T640 272V380H0Z" fill="#f2d39a"/><path d="M125 282V145q0-108 195-108t195 108v137" fill="#fffaf0" opacity=".65"/><path d="M148 282V153q0-88 172-88t172 88v129" fill="none" stroke="#e7b64d" strokeWidth="8" opacity=".65"/><circle cx="320" cy="110" r="32" fill="#ffe6a6" opacity=".85"/></>;
  let scene;
  if (type === "shraddha") scene = <><path d="M185 268h270l-18 28H203Z" fill="#854124"/><path d="M215 228h210v40H215Z" fill="#a85d2c"/><path d="M245 222q15-34 30 0m90 0q15-34 30 0" fill="none" stroke="#e58919" strokeWidth="10" strokeLinecap="round"/><ellipse cx="320" cy="224" rx="42" ry="13" fill="#d99a32"/><path d="M294 218q26-45 52 0Z" fill="#fff0bd" stroke="#aa6423" strokeWidth="5"/><path d="M320 179c-19 20-18 33 0 40 18-7 19-20 0-40Z" fill="#f4a51c"/><circle cx="248" cy="178" r="10" fill="#e74a31"/><circle cx="392" cy="178" r="10" fill="#e74a31"/><path d="M228 190q20-25 40 0m104 0q20-25 40 0" fill="none" stroke="#2d7b4f" strokeWidth="6"/></>;
  else if (type === "yajna") scene = <><path d="M205 248h230l-28 63H233Z" fill="#b66a28"/><path d="M225 248h190l-24 43H249Z" fill="#6d3a22"/><path d="M320 244c-50-37-11-69 0-105 11 36 50 68 0 105Z" fill="#ef711d"/><path d="M320 234c-22-23-5-43 0-61 5 18 22 38 0 61Z" fill="#ffd34e"/><path d="M191 235l32 13m194-13-32 13M240 210l23 22m114-22-23 22" stroke="#8b5627" strokeWidth="12" strokeLinecap="round"/><circle cx="191" cy="147" r="8" fill="#d99118"/><circle cx="449" cy="157" r="8" fill="#d99118"/></>;
  else if (type === "foundation") scene = <><path d="M185 265h270v42H185Z" fill="#a94f36"/><path d="M205 224h230v41H205Z" fill="#c8653c"/><path d="M225 184h190v40H225Z" fill="#a94f36"/><path d="M245 144h150v40H245Z" fill="#c8653c"/><path d="M250 267v40m65-40v40m65-40v40" stroke="#f3c781" strokeWidth="5"/><path d="M285 133q35-45 70 0v25h-70Z" fill="#d79c32"/><ellipse cx="320" cy="132" rx="36" ry="10" fill="#f1c95f"/><path d="M320 96v26" stroke="#479354" strokeWidth="8"/><path d="M320 102q-28-16-25-34 25 1 25 34m0 0q27-18 28-34-25 2-28 34" fill="#4f9855"/></>;
  else if (type === "post") scene = <><path d="M304 112h32v179h-32Z" fill="#a75c30"/><path d="M294 109h52v18h-52Z" fill="#d49737"/><path d="M290 160q30 19 60 0m-60 53q30 19 60 0" fill="none" stroke="#f1c650" strokeWidth="8"/><path d="M320 108V79" stroke="#397b45" strokeWidth="7"/><path d="M320 89q-37-12-38-33 31-1 38 33m0 0q31-20 31-40-30 3-31 40" fill="#4d974e"/><path d="M232 291q-3-35 22-46 25 11 22 46m90 0q-3-35 22-46 25 11 22 46" fill="#d89933"/><circle cx="254" cy="248" r="9" fill="#fff2b8"/><circle cx="410" cy="248" r="9" fill="#fff2b8"/></>;
  else if (type === "vehicle") scene = <><path d="M174 229l32-67q8-17 28-17h160q20 0 29 18l34 66v66H174Z" fill="#9e3426"/><path d="M226 160h169l27 57H199Z" fill="#f4d991"/><path d="M307 161v56" stroke="#9e3426" strokeWidth="6"/><path d="M182 229h268" stroke="#eab642" strokeWidth="8"/><circle cx="233" cy="287" r="27" fill="#422e23"/><circle cx="233" cy="287" r="12" fill="#d6b770"/><circle cx="397" cy="287" r="27" fill="#422e23"/><circle cx="397" cy="287" r="12" fill="#d6b770"/><path d="M223 130q97 28 177 0" fill="none" stroke="#e2a72c" strokeWidth="7"/><circle cx="278" cy="144" r="7" fill="#e8432d"/><circle cx="320" cy="148" r="7" fill="#e8432d"/><circle cx="362" cy="144" r="7" fill="#e8432d"/></>;
  else if (type === "annaprashan") scene = <><path d="M222 247q98 39 196 0l-22 45H244Z" fill="#d28c28"/><ellipse cx="320" cy="247" rx="98" ry="27" fill="#ffe5a1" stroke="#ac6923" strokeWidth="7"/><ellipse cx="320" cy="242" rx="62" ry="15" fill="#fff8dc"/><path d="M319 238q-25-26 0-40 25 14 0 40Z" fill="#f4bc43"/><path d="M292 173q28-33 56 0v44h-56Z" fill="#f2bd87"/><circle cx="320" cy="145" r="36" fill="#f3c99d"/><path d="M282 141q5-48 42-43 32 5 34 42-27-18-76 1" fill="#493024"/><path d="M306 151h5m18 0h5" stroke="#52372d" strokeWidth="5" strokeLinecap="round"/><path d="M205 201q-22-22-35 0m265 0q22-22 35 0" fill="none" stroke="#3b884d" strokeWidth="10"/></>;
  else scene = <><path d="M223 260h194" stroke="#986032" strokeWidth="14" strokeLinecap="round"/><path d="M244 255l31-48 31 48m26 0 31-48 31 48" fill="none" stroke="#d79b34" strokeWidth="10" strokeLinejoin="round"/><rect x="270" y="185" width="100" height="61" rx="7" fill="#273c50"/><path d="M284 229l19-28 14 19 13-14 25 23" fill="none" stroke="#f1da99" strokeWidth="5"/><path d="M320 246v15" stroke="#503621" strokeWidth="6"/><circle cx="320" cy="153" r="42" fill="#f0c396"/><path d="M278 151q1-50 44-47 37 4 40 48-30-22-84-1" fill="#493024"/><path d="M298 158h6m32 0h6" stroke="#52372d" strokeWidth="5" strokeLinecap="round"/><path d="M271 198q-45 6-54 38m152-38q45 6 54 38" fill="none" stroke="#e5a52b" strokeWidth="12"/></>;
  return <svg className="service-illustration" viewBox="0 0 640 380" role="img" aria-label={t("services.imageAlt", { service: name })}>{common}{scene}</svg>;
}

function Brand() {
  const { t } = useI18n();
  return (
    <Link to="/" className="brand" aria-label={t("brand.name")}>
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <path d="M24 6c-1 7-7 8-7 13 0 4 3 7 7 7s7-3 7-7c0-5-6-6-7-13Z"/>
          <path d="M10 38h28M14 34h20l-2-8H16l-2 8Zm4-8 6-7 6 7"/>
          <circle cx="24" cy="17" r="3"/><path d="M7 41h34"/>
        </svg>
      </span>
      <span>{t("brand.name")}</span>
    </Link>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useI18n();
  return (
    <header className="header">
      <Link to="/" className="header-logo" aria-label={t("brand.aria")}>
        <img src="/assets/bengali-temple-priest-booking-logo.png" alt={t("brand.name")} />
      </Link>
      <nav id="primary-navigation" className={menuOpen ? "nav nav-open" : "nav"}>
        <Link className="active" to="/#home" onClick={() => setMenuOpen(false)}>{t("nav.home")}</Link>
        <Link to="/#services" onClick={() => setMenuOpen(false)}>{t("nav.services")}</Link>
        <Link to="/#about" onClick={() => setMenuOpen(false)}>{t("nav.priests")}</Link>
        <Link to="/#how" onClick={() => setMenuOpen(false)}>{t("nav.how")}</Link>
        <Link to="/#contact" onClick={() => setMenuOpen(false)}>{t("nav.contact")}</Link>
        <div className="nav-mobile-actions">
          <Link className="btn btn-outline small" to="/login" onClick={() => setMenuOpen(false)}>{t("nav.login")}</Link>
          <Link className="btn small" to="/register" onClick={() => setMenuOpen(false)}>{t("nav.register")}</Link>
        </div>
      </nav>
      <div className="header-actions">
        <LanguageSelector/>
        <Link className="btn btn-outline small" to="/login">{t("nav.login")}</Link>
        <Link className="btn small" to="/register">{t("nav.register")}</Link>
        <button className="mobile-menu" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")} onClick={() => setMenuOpen(value => !value)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}

function LanguageSelector() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, t } = useI18n();
  const options = [["bn", t("language.bengali")], ["en", t("language.english")], ["hi", t("language.hindi")]];
  return <div className="language-switcher">
    <button className="language-trigger" type="button" aria-label={t("language.choose")} aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen(value => !value)}>
      <Globe size={20}/><span>{language.toUpperCase()}</span><ChevronDown size={15}/>
    </button>
    {open&&<div className="language-menu" role="menu" aria-label={t("language.choose")}>
      {options.map(([code,label])=><button type="button" role="menuitemradio" aria-checked={language===code} className={language===code?"selected":""} key={code} onClick={()=>{setLanguage(code);setOpen(false)}}>{label}</button>)}
    </div>}
  </div>;
}

function Landing() {
  const navigate = useNavigate();
  const { t } = useI18n();
  return (
    <>
      <Header/>
      <main>
        <section className="hero" id="home">
          <div className="hero-festive" aria-hidden="true"><span className="garland garland-a"/><span className="garland garland-b"/><span className="petal petal-a"/><span className="petal petal-b"/><span className="petal petal-c"/><span className="petal petal-d"/><span className="petal petal-e"/></div>
          <div className="hero-copy">
            <h1 className="localized-lines">{t("hero.title")}</h1>
            <p className="hero-sub localized-lines">{t("hero.description")}</p>
            <button className="btn hero-btn" onClick={() => navigate("/register")}>{t("hero.book")} <ArrowRight size={22}/></button>
          </div>
          <div className="hero-art" role="img" aria-label={t("hero.imageAlt")}></div>
        </section>

        <section className="trust-strip" id="about">
          <div><CalendarDays/><span>{t("trust.easy")}</span></div>
          <div><Award/><span>{t("trust.experienced")}</span></div>
          <div><ShieldCheck/><span>{t("trust.safe")}</span></div>
        </section>

        <section className="services section" id="services">
          <div className="section-petals" aria-hidden="true"><span className="petal petal-f"/><span className="petal petal-g"/><span className="petal petal-h"/><span className="floral-corner floral-left"/><span className="floral-corner floral-right"/></div>
          <div className="section-title"><span className="ornament left"></span><h2>{t("services.title")}</h2><span className="ornament right"></span></div>
          <div className="service-grid">
            {services.map(({id,nameKey,icon: Icon}) => (
              <button className="service-card" key={id} onClick={() => navigate(`/register?service=${id}`)}>
                <div className="service-icon"><Icon size={49} strokeWidth={1.6}/></div>
                <h3>{t(nameKey)}</h3>
              </button>
            ))}
          </div>
          <div className="new-services-heading"><h3>{t("services.moreTitle")}</h3><p>{t("services.moreDescription")}</p></div>
          <div className="new-service-grid">
            {newReligiousServices.map(({id,nameKey,descriptionKey,type}) => (
              <article className="new-service-card" key={id}>
                <ServiceIllustration type={type} name={t(nameKey)}/>
                <div className="new-service-content">
                  <h3>{t(nameKey)}</h3>
                  <p>{t(descriptionKey)}</p>
                  <button className="new-service-book" type="button" onClick={() => navigate(`/register?service=${id}`)}>{t("services.book")} <ArrowRight size={18}/></button>
                </div>
              </article>
            ))}
          </div>
          <button className="btn btn-outline view-all" onClick={() => navigate("/register")}>{t("services.viewAll")} <ArrowRight size={19}/></button>
        </section>

        <section className="how section" id="how">
          <h2>{t("steps.title")}</h2>
          <div className="steps">
            <div><b>{t("steps.one")}</b><h3>{t("steps.chooseTitle")}</h3><p>{t("steps.chooseDescription")}</p></div>
            <div><b>{t("steps.two")}</b><h3>{t("steps.detailsTitle")}</h3><p>{t("steps.detailsDescription")}</p></div>
            <div><b>{t("steps.three")}</b><h3>{t("steps.confirmTitle")}</h3><p>{t("steps.confirmDescription")}</p></div>
          </div>
        </section>
      </main>
      <footer id="contact"><Brand/><p>{t("footer.tagline")}</p><span>{t("footer.copyright")}</span></footer>
    </>
  );
}

function RegistrationPage() {
  const [searchParams] = useSearchParams();
  const { t, language } = useI18n();
  const selectedServiceId = searchParams.get("service");
  const selectedService = [...services, ...newReligiousServices].find(({id}) => id === selectedServiceId);
  const selectedServiceName = selectedService ? t(selectedService.nameKey) : "";
  const [showPassword,setShowPassword] = useState(false);
  const [showConfirm,setShowConfirm] = useState(false);
  const [notice,setNotice] = useState(null);
  useEffect(() => {
    document.querySelectorAll(".register-page input").forEach(input => input.setCustomValidity(""));
  }, [language]);
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get("password") !== data.get("confirmPassword")) { setNotice({key:"register.passwordMismatch"}); return; }
    const requestedService = data.get("selectedService");
    if (requestedService) setNotice({key:"register.demoService",serviceKey:selectedService.nameKey});
    else setNotice({key:"register.demo"});
  };
  const field = (labelKey,placeholderKey,Icon,type,name,wide=false) => <label className={`register-field${wide?" field-wide":""}`} key={name}><span><Icon size={21}/>{t(labelKey)} <b>*</b></span><input required type={type} name={name} placeholder={t(placeholderKey)} minLength={type==="password"?8:undefined} onInvalid={event=>event.currentTarget.setCustomValidity(event.currentTarget.validity.valueMissing?t("validation.required"):event.currentTarget.validity.typeMismatch?t("validation.email"):t("validation.passwordLength"))} onInput={event=>event.currentTarget.setCustomValidity("")} autoComplete={name==="fullname"?"name":name==="phonenumber"?"tel":name==="emailaddress"?"email":undefined}/></label>;
  return <><Header/><main className="register-page">
    <RegistrationWatermarks/>
    <div className="register-petals" aria-hidden="true"><span className="petal rp-a"/><span className="petal rp-b"/><span className="petal rp-c"/><span className="petal rp-d"/><span className="reg-garland rg-a"/><span className="reg-garland rg-b"/></div>
    <section className="register-branding">
      <Brand/><h1 className="localized-lines">{t("register.heading")}</h1>
      <p className="localized-lines">{t("register.tagline")}</p>
      <div className="register-benefits"><div><CalendarDays/><span className="localized-lines">{t("register.benefitFast")}</span></div><div><ShieldCheck/><span className="localized-lines">{t("register.benefitSafe")}</span></div><div><UsersRound/><span className="localized-lines">{t("register.benefitTrusted")}</span></div></div>
      <div className="register-puja" role="img" aria-label={t("register.imageAlt")}/><span className="register-temple" aria-hidden="true">♙</span>
    </section>
    <section className="register-card">
      <div className="register-corner corner-tl"/><div className="register-corner corner-tr"/><div className="register-corner corner-bl"/><div className="register-corner corner-br"/>
      <div className="register-lotus"><Flower2 size={47} fill="currentColor" strokeWidth={1.3}/></div>
      <div className="register-title"><span/><h2>{t("register.formTitle")}</h2><span/></div>
      <p className="register-subtitle">{t("register.subtitle")}</p>
      {selectedServiceName&&<div className="selected-service"><span>{t("register.selectedService")}</span><strong>{selectedServiceName}</strong></div>}
      <form onSubmit={submit} className="register-form">
        <input type="hidden" name="selectedService" value={selectedServiceName}/>
        {field("register.fullName","register.fullNamePlaceholder",UserRound,"text","fullname")}{field("register.phone","register.phonePlaceholder",UserRound,"tel","phonenumber")}
        {field("register.email","register.emailPlaceholder",Mail,"email","emailaddress",true)}
        <label className="register-field"><span><LockKeyhole size={21}/>{t("register.password")} <b>*</b></span><div className="register-password"><input required minLength={8} name="password" type={showPassword?"text":"password"} placeholder={t("register.passwordPlaceholder")} autoComplete="new-password" onInvalid={event=>event.currentTarget.setCustomValidity(event.currentTarget.validity.valueMissing?t("validation.required"):t("validation.passwordLength"))} onInput={event=>event.currentTarget.setCustomValidity("")}/><button type="button" onClick={()=>setShowPassword(!showPassword)} aria-label={showPassword?t("register.hidePassword"):t("register.showPassword")}>{showPassword?<EyeOff/>:<Eye/>}</button></div></label>
        <label className="register-field"><span><LockKeyhole size={21}/>{t("register.confirmPassword")} <b>*</b></span><div className="register-password"><input required minLength={8} name="confirmPassword" type={showConfirm?"text":"password"} placeholder={t("register.confirmPasswordPlaceholder")} autoComplete="new-password" onInvalid={event=>event.currentTarget.setCustomValidity(event.currentTarget.validity.valueMissing?t("validation.required"):t("validation.passwordLength"))} onInput={event=>event.currentTarget.setCustomValidity("")}/><button type="button" onClick={()=>setShowConfirm(!showConfirm)} aria-label={showConfirm?t("register.hidePassword"):t("register.showPassword")}>{showConfirm?<EyeOff/>:<Eye/>}</button></div></label>
        <label className="register-terms"><input required type="checkbox" name="terms" onInvalid={event=>event.currentTarget.setCustomValidity(t("validation.required"))} onChange={event=>event.currentTarget.setCustomValidity("")}/><span>{t("register.termsPrefix")} <a href="#terms" onClick={e=>{e.preventDefault();setNotice({key:"register.termsNotice"})}}>{t("register.terms")}</a> {t("register.and")} <a href="#privacy" onClick={e=>{e.preventDefault();setNotice({key:"register.privacyNotice"})}}>{t("register.privacy")}</a></span></label>
        <button className="register-submit" type="submit">{t("register.submit")} <ArrowRight size={25}/></button>
      </form>
      <div className="register-divider"><span/>{t("register.orSocial")}<span/></div>
      <div className="register-social"><button type="button" onClick={()=>setNotice({key:"register.googleNotice"})}><b className="google-g">G</b>Google</button><button type="button" onClick={()=>setNotice({key:"register.facebookNotice"})}><Facebook size={22} fill="#1877f2" color="#1877f2"/>Facebook</button></div>
      {notice&&<p className="register-notice" role="status">{t(notice.key, notice.serviceKey?{service:t(notice.serviceKey)}:{})}</p>}
      <p className="register-login">{t("register.loginPrompt")} <Link to="/login">{t("register.loginLink")}</Link></p>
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

function LoginPage() {
  const { t, language } = useI18n();
  const [showPassword,setShowPassword] = useState(false);
  const [notice,setNotice] = useState(null);
  useEffect(() => {
    document.querySelectorAll(".login-page input").forEach(input => input.setCustomValidity(""));
  }, [language]);
  return <><Header/><main className="login-page">
    <div className="login-artwork-watermark" aria-hidden="true"/>
    <span className="login-mandala mandala-one"/><span className="login-mandala mandala-two"/><span className="login-bell" aria-hidden="true">♧</span>
    <section className="login-brand-panel">
      <div className="login-arch">
        <Brand/>
        <h1 className="localized-lines">{t("login.heading")}</h1>
        <p className="localized-lines">{t("login.tagline")}</p>
        <div className="login-puja-art" role="img" aria-label={t("login.imageAlt")}/>
      </div>
    </section>
    <section className="login-card">
      <div className="login-lotus"><Flower2 size={46} fill="currentColor" strokeWidth={1.4}/></div>
      <div className="login-title-row"><span/><h2>{t("login.title")}</h2><span/></div>
      <p className="login-subtitle">{t("login.subtitle")}</p>
      <form onSubmit={e=>{e.preventDefault();setNotice({key:"login.demo"})}}>
        <label className="login-label"><span><Mail size={19}/>{t("login.email")}</span><input required type="email" placeholder={t("login.emailPlaceholder")} onInvalid={event=>event.currentTarget.setCustomValidity(event.currentTarget.validity.valueMissing?t("validation.required"):t("validation.email"))} onInput={event=>event.currentTarget.setCustomValidity("")}/></label>
        <label className="login-label"><span><LockKeyhole size={19}/>{t("login.password")}</span><div className="login-password"><input required type={showPassword?"text":"password"} placeholder={t("login.passwordPlaceholder")} onInvalid={event=>event.currentTarget.setCustomValidity(t("validation.required"))} onInput={event=>event.currentTarget.setCustomValidity("")}/><button type="button" aria-label={showPassword?t("register.hidePassword"):t("register.showPassword")} onClick={()=>setShowPassword(!showPassword)}>{showPassword?<EyeOff size={20}/>:<Eye size={20}/>}</button></div></label>
        <div className="login-options"><label className="remember"><input type="checkbox"/>{t("login.remember")}</label><a href="#forgot" onClick={e=>{e.preventDefault();setNotice({key:"login.recoveryNotice"})}}>{t("login.forgot")}</a></div>
        <button className="login-submit" type="submit">{t("login.submit")} <ArrowRight size={25}/></button>
      </form>
      <div className="login-divider"><span/>{t("login.orSocial")}<span/></div>
      <div className="login-social"><button type="button" onClick={()=>setNotice({key:"login.googleNotice"})}><b className="google-g">G</b>Google</button><button type="button" onClick={()=>setNotice({key:"login.facebookNotice"})}><Facebook size={22} fill="#1877f2" color="#1877f2"/>Facebook</button></div>
      {notice&&<p className="login-notice" role="status">{t(notice.key)}</p>}
      <p className="login-register">{t("login.registerPrompt")} <Link to="/register">{t("login.registerLink")}</Link></p>
    </section>
  </main></>
}

function App() {
  return (
    <I18nProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/register" element={<RegistrationPage/>}/>
      </Routes>
    </BrowserRouter>
    </I18nProvider>
  );
}

createRoot(document.getElementById("root")).render(<App/>);
