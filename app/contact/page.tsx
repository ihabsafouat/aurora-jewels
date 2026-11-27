"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {SiteHeader,SiteFooter} from "../SiteChrome";
import { ChevronDown, Mail, MapPin, Send } from "lucide-react";
import { translateText, type Language } from "../i18n";

export default function ContactPage() {
  const [language, setLanguage] = useState<Language>("ar");
  const [openedMail, setOpenedMail] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("aurora-language");
    if (saved === "en" || saved === "fr" || saved === "ar") setLanguage(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem("aurora-language", language);
    document.documentElement.lang = language === "fr" ? "fr-MA" : language === "ar" ? "ar-MA" : "en-MA";
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = language === "fr" ? "Contact — Aurora" : language === "ar" ? "تواصلي معنا — أورورا" : "Contact — Aurora";
  }, [language]);
  const t = (value: string) => language === "en" ? value : translateText(value, language);
  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Aurora enquiry from ${String(form.get("name"))}`);
    const body = encodeURIComponent(`Name: ${form.get("name")}\nEmail: ${form.get("email")}\nPhone: ${form.get("phone") || "—"}\n\n${form.get("message")}`);
    window.location.href = `mailto:hello@aurora.ma?subject=${subject}&body=${body}`;
    setOpenedMail(true);
  };

  return <main className="contact-page" dir={language === "ar" ? "rtl" : "ltr"}>
    <SiteHeader language={language} onLanguage={setLanguage}/>
    <section className="contact-hero"><span className="eyebrow">{t("AURORA CARES")}</span><h1>{t("Here for the little details.")}</h1><p>{t("Questions about a piece, an order, or a gift? Send us a note and our team will be glad to help.")}</p></section>
    <section className="contact-layout"><div className="contact-side-info"><article className="contact-info-card"><span className="contact-info-icon"><Mail size={18}/></span><span className="eyebrow">{t("EMAIL THE ATELIER")}</span><a href="mailto:hello@aurora.ma">hello@aurora.ma</a><p>{t("For product details, order questions, and thoughtful gift advice.")}</p></article><article className="contact-info-card"><span className="contact-info-icon"><MapPin size={18}/></span><span className="eyebrow">{t("MADE WITH INTENTION")}</span><b>{t("Morocco, with care.")}</b><p>{t("Casablanca: 20 DH. Other major cities: 35 DH. Rural areas: 45 DH. Delivery is added at checkout.")}</p></article><div className="contact-note"><span>✳</span><p>{t("Every note is read by a real person on the Aurora team.")}</p></div></div><form className="contact-form" onSubmit={sendMessage}><span className="eyebrow">{t("WRITE TO US")}</span><h2>{t("What can we help with?")}</h2><label>{t("Your name")}<input required name="name" autoComplete="name" placeholder={t("Name")}/></label><label>{t("Email address")}<input required name="email" type="email" autoComplete="email" placeholder="name@example.com"/></label><label>{t("Phone number")}<input name="phone" type="tel" autoComplete="tel" placeholder="+212"/></label><label>{t("Your message")}<textarea required name="message" rows={5} placeholder={t("Tell us how we can help")}/></label><button className="button button-green" type="submit"><Send size={15}/>{t("Prepare email")}</button>{openedMail&&<p className="contact-mail-status">{t("Your email app should open with your message ready to send.")}</p>}</form></section>
    <SiteFooter language={language}/>
  </main>;
}
