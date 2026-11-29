'use client';

import Link from 'next/link';
import { Smartphone, Moon, Info, Mail, Shield, FileText, ChevronRight, Sparkles, Lightbulb, HelpCircle } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

function Row({ href, Icon, label }) {
  return (
    <Link className="row row-link" href={href}>
      <div className="row-ico"><Icon className="icon" /></div>
      <div className="row-main"><div className="row-title">{label}</div></div>
      <ChevronRight className="icon faint" />
    </Link>
  );
}

export default function MorePage() {
  const { theme, changeTheme } = useTheme();
  return (
    <div className="container page">
      <h1 style={{ marginBottom: 24 }}>More</h1>
      <div className="list" style={{ marginBottom: 16 }}>
        <Row href="/store" Icon={Smartphone} label="Get the Android app" />
        <div className="row">
          <div className="row-ico"><Moon className="icon" /></div>
          <div className="row-main"><div className="row-title">Dark mode</div></div>
          <label className="switch"><input type="checkbox" checked={theme === 'dark'} onChange={(e) => changeTheme(e.target.checked ? 'dark' : 'light')} aria-label="Dark mode" /><span className="track" /></label>
        </div>
      </div>
      <div className="list">
        <Row href="/features" Icon={Sparkles} label="Features" />
        <Row href="/use-cases" Icon={Lightbulb} label="Use cases" />
        <Row href="/faq" Icon={HelpCircle} label="FAQ" />
        <Row href="/about" Icon={Info} label="About" />
        <Row href="/contact" Icon={Mail} label="Contact" />
        <Row href="/privacy" Icon={Shield} label="Privacy Policy" />
        <Row href="/terms" Icon={FileText} label="Terms of Service" />
      </div>
    </div>
  );
}
