import React from "react";
import "./ContactPage.css";
import Header from "../components/Header";
import { useState } from "react";
import SubPageBanner from "../components/Sub/SubPageBanner";
import Footer from "../components/Footer";

export default function ContactPage() {

    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        message: "",
        agree: false,
      });
    
      const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === "checkbox" ? checked : value });
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.agree) {
          alert("개인정보 처리방침에 동의해주세요.");
          return;
        }
        alert("문의가 정상적으로 제출되었습니다.");
      };

  return (
    <>
      <SubPageBanner title="고객문의" area="CUSTOMER AREAS"/>

      <section className="contact-section">

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="policy-box">
          <p>
            입력하신 개인정보는 문의 응대 외의 목적으로 사용되지 않으며, 관련
            법령에 따라 안전하게 보호됩니다.
          </p>
          <label className="agree-box">
            <input
              type="checkbox"
              name="agree"
              checked={form.agree}
              onChange={handleChange}
            />
            개인정보처리방침에 동의합니다 <span>(필수)</span>
          </label>
        </div>

        <label>
          이름<span>*</span>
          <input
            type="text"
            name="name"
            placeholder="ex) 홍길동"
            value={form.name}
            onChange={handleChange}
          />
        </label>

        <label>
          연락처<span>*</span>
          <input
            type="text"
            name="phone"
            placeholder="ex) 010-1234-5678"
            value={form.phone}
            onChange={handleChange}
          />
        </label>

        <label>
          이메일<span>*</span>
          <input
            type="email"
            name="email"
            placeholder="ex) daoc@email.com"
            value={form.email}
            onChange={handleChange}
          />
        </label>

        <label>
          문의내용<span>*</span>
          <textarea
            name="message"
            placeholder="문의 내용을 입력해주세요."
            value={form.message}
            onChange={handleChange}
          />
        </label>

        <button type="submit" className="submit-btn">
          작성완료
        </button>
      </form>
    </section>
    <Footer/>
    </>
  );
}
