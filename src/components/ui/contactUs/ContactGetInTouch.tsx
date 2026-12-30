import { MailIcon, PinIcon } from "@/assets/contactUs";
import { Container } from "@/components/common";
import ContactUsForm from "@/components/common/ContactUsForm";
import { Heading } from "@/components/feature";
import {
  CONTACT_COMPANY_NUMBER,
  CONTACT_EMAIL,
  CONTACT_EMAIL_IS_PLACEHOLDER,
  contactForm,
  offices
} from "@/data/contactUs";
import { company } from "@/data/company";

const ContactGetInTouch = () => {
  return (
    <section className='contactTouch' aria-labelledby='contact-heading'>
      <Container className='main'>
        <h2 className='contactTouch__srOnly' id='contact-heading'>
          Get in touch
        </h2>
        <div className='contactTouch__split'>
          <div className='contactTouch__offices'>
            {offices.map(office => (
              <div className='contactTouch__item' key={office.name}>
                <span className='contactTouch__icon'>
                  <PinIcon />
                </span>
                <div>
                  <p className='contactTouch__name'>{office.name}</p>
                  {office.note && <p className='contactTouch__note'>{office.note}</p>}
                  <address className='contactTouch__address'>
                    {office.address.map(line => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                </div>
              </div>
            ))}
            <div className='contactTouch__item'>
              <span className='contactTouch__icon'>
                <MailIcon />
              </span>
              {CONTACT_EMAIL_IS_PLACEHOLDER ? (
                <p className='contactTouch__name'>{CONTACT_EMAIL}</p>
              ) : (
                <a className='contactTouch__name contactTouch__mail' href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              )}
            </div>
            <p className='contactTouch__note'>
              {company.legalName}
            </p>
            <p className='contactTouch__note'>
              Company number {CONTACT_COMPANY_NUMBER}
            </p>
          </div>
          <div className='contactTouch__card'>
            <Heading className='h3' level={3}>
              {contactForm.heading}
            </Heading>
            <ContactUsForm showIntro={false} />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactGetInTouch;
