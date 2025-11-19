import React from 'react';
import { Accordion } from 'react-bootstrap';
import Footer from './FrontPage/Footer.tsx';

export default function HelpPage() {
  const faqs = [
    {
      question: "How do I list my business?",
      answer: "Click on the 'Add Business' button on the homepage and follow the form instructions to submit your listing.",
    },
    {
      question: "How do I edit or update my listing?",
      answer: "Login to your account, go to 'My Listings', then click 'Edit' on the business you want to update.",
    },
    {
      question: "Is listing my business free?",
      answer: "Yes! Basic listings are free. We also offer premium plans for additional visibility.",
    },
    {
      question: "Why Listing is important?",
      answer: "You can use the 'Contact Us' page to send a message or email us directly at support@businesslist.com.",
    },
   
     {
      question: "Are Listing and membership same?",
      answer: "Users must log in, then visit your business listing to submit a review and rating.",
    }, {
      question: "Benifits of joinning Acagega",
      answer: "Users must log in, then visit your business listing to submit a review and rating.",
    },
  ];

  return (
    <>
        <div className="help-page">
      <div className="help-header text-center py-5">
        <h1>Need Help?</h1>
        <p>Find answers to common questions or contact our support team for assistance.</p>
      </div>

      <div className="container py-5">
        <h3 className="mb-4">Frequently Asked Questions</h3>

        <Accordion defaultActiveKey="0" id="faqAccordion">
          {faqs.map((faq, index) => (
            <Accordion.Item eventKey={index.toString()} key={index}>
              <Accordion.Header>{faq.question}</Accordion.Header>
              <Accordion.Body>{faq.answer}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>

        {/* <div className="mt-5 text-center">
          <h4>Still need help?</h4>
          <p>Contact our support team and we'll get back to you as soon as possible.</p>
          <a href="/contact" className="btn contact-btn mt-3">Contact Support</a>
        </div> */}
      </div>
    </div>
    <Footer/>
    </>
  );
}
