import React from "react";

const Contact = () => {

  return (
    <div style={styles.container}>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
      {/* Main Content */}
      <main style={styles.main}>
        {/* Left Section - Contact Information */}
        <div style={styles.leftSection}>
          <h4 style={styles.heading}>Get in touch with us</h4>

          {/* Contact Details */}
          <div style={styles.contactDetailsContainer}>
            {/* Address */}
            <div style={styles.addressWrapper}>
              <p style={styles.addressText}>
                #151, ALTEK, 3rd Floor, <br />
                RAMDEV MEDICALS UPSTAIRS <br />
                8th Cross Road, 1st Main Rd, <br />
                Aswath Nagar, Marathahalli <br />
                Bengaluru-560037, Karnataka
              </p>
            </div>

            {/* Email */}
            <a
              href="mailto:hr@altekinstitution.com"
              style={styles.emailLink}
            >
              <i className="fas fa-envelope" style={{ fontSize: "16px" }}></i>
              <span>hr@altekinstitution.com</span>
            </a>

            {/* WhatsApp */}
            <a
              href="https://api.whatsapp.com/send?phone=919019926904"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.whatsappLink}
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/WhatsApp_icon.png/662px-WhatsApp_icon.png"
                alt="whatsapp"
                style={styles.whatsappIcon}
              />
              <span>+91 9019926904</span>
              <i className="fas fa-phone" style={{ color: "#3b82f6", fontSize: "16px" }}></i>
            </a>
          </div>

          {/* Location Map */}
          <div style={styles.mapContainer}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.193834713823!2d77.69918927487038!3d12.959445215145086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1383fc363ceb%3A0x66009e3075ae9b11!2sALTEK%20SOFTWARE%20TRAINING%20INSTITUTION!5e0!3m2!1sen!2sin!4v1736832242343!5m2!1sen!2sin"
              style={styles.iframe}
              title="ALTEK Software Training Institution Location"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Right Section - WhatsApp CTA */}
        <div style={styles.rightSection}>
          <a
            href="https://api.whatsapp.com/send?phone=919019926904"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.whatsappCtaLink}
          >
            {/* WhatsApp SVG with logo */}
            <div style={styles.svgContainer}>
              <svg
                width="90"
                height="90"
                viewBox="0 0 60 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                style={styles.svgLogo}
              >
                <path
                  d="M3.31205 57.7242L5.66327 59.0883L5.66904 56.37L3.31205 57.7242ZM26.5696 21.2249C26.6938 21.1864 26.7633 21.0545 26.7248 20.9303C26.6864 20.8062 26.5545 20.7367 26.4303 20.7751L26.5696 21.2249ZM5.45 57.9632C7.66532 57.7687 10.1552 57.016 12.4386 55.9076C14.7212 54.7996 16.8148 53.3277 18.2271 51.6816C19.6374 50.0379 20.3956 48.1851 19.9161 46.3398C19.4378 44.4991 17.7494 42.7525 14.4735 41.2665L14.279 41.6953C17.5015 43.157 19.0346 44.8194 19.4604 46.4582C19.8851 48.0923 19.2302 49.7894 17.8698 51.375C16.5114 52.9582 14.4767 54.395 12.233 55.4841C9.99021 56.5728 7.55597 57.3057 5.40883 57.4942L5.45 57.9632ZM14.4735 41.2665C10.9689 39.6768 9.15216 37.9078 8.55334 36.1225C7.95898 34.3504 8.54067 32.4841 10.027 30.631C13.0082 26.9139 19.5102 23.4109 26.5696 21.2249L26.4303 20.7751C19.3433 22.9697 12.7303 26.5078 9.65969 30.3364C8.12009 32.256 7.44167 34.2887 8.10696 36.2722C8.76781 38.2425 10.7305 40.0856 14.279 41.6953L14.4735 41.2665Z"
                  fill="currentColor"
                />
                <path
                  d="M23.3509 15.64C22.4042 16.96 21.3642 18.02 20.2309 18.82C18.8442 19.78 17.4642 20.26 16.0909 20.26C14.7709 20.26 14.1109 19.6733 14.1109 18.5C14.1109 17.2467 14.5442 16.1867 15.4109 15.32C16.2642 14.44 17.3242 14 18.5909 14C18.8975 14 19.1709 14.1 19.4109 14.3C19.6642 14.4867 19.7909 14.7333 19.7909 15.04C19.7909 15.3467 19.6642 15.62 19.4109 15.86C19.1709 16.1 18.8975 16.22 18.5909 16.22C18.1109 16.22 17.8709 16.0467 17.8709 15.7C17.8709 15.42 17.9375 15.1933 18.0709 15.02C18.2842 15.1933 18.4775 15.28 18.6509 15.28C18.7709 15.28 18.9042 15.2 19.0509 15.04C19.1975 14.88 19.2709 14.74 19.2709 14.62C19.2709 14.34 19.0442 14.2 18.5909 14.2C17.9909 14.2 17.2642 14.88 16.4109 16.24C15.5975 17.5333 15.1909 18.5533 15.1909 19.3C15.1909 19.78 15.4909 20.02 16.0909 20.02C17.3842 20.02 18.7242 19.54 20.1109 18.58C21.2709 17.7667 22.2975 16.74 23.1909 15.5L23.3509 15.64ZM30.7643 7.52C30.7376 8.30667 30.271 9.38667 29.3643 10.76C28.231 12.4667 26.7643 13.8467 24.9643 14.9L24.0043 17C23.591 17.88 23.3843 18.68 23.3843 19.4C23.3843 19.72 23.5243 19.88 23.8043 19.88C24.4443 19.88 25.231 19.2933 26.1643 18.12C26.8576 17.2667 27.431 16.3933 27.8843 15.5L28.0443 15.64C27.311 16.9733 26.6776 17.9467 26.1443 18.56C25.211 19.6533 24.251 20.22 23.2643 20.26C22.891 20.2733 22.591 20.1 22.3643 19.74C22.191 19.4467 22.1043 19.0733 22.1043 18.62C22.1043 17.5267 22.6576 16.0067 23.7643 14.06C24.151 13.38 24.5776 12.7 25.0443 12.02C25.5243 11.3267 26.0443 10.62 26.6043 9.9C28.231 7.83333 29.411 6.8 30.1443 6.8C30.3176 6.8 30.4643 6.88 30.5843 7.04C30.7043 7.18667 30.7643 7.34667 30.7643 7.52ZM29.9043 7.64C29.9043 7.36 29.811 7.22 29.6243 7.22C29.251 7.22 28.4843 8.26 27.3243 10.34C26.831 11.2333 26.4176 12.0067 26.0843 12.66C25.7643 13.3 25.531 13.8267 25.3843 14.24C26.491 13.5867 27.5576 12.4267 28.5843 10.76C29.4643 9.32 29.9043 8.28 29.9043 7.64ZM31.5518 11.68C31.5518 11.96 31.4518 12.22 31.2518 12.46C31.0651 12.7 30.8385 12.82 30.5718 12.82C30.3585 12.82 30.1785 12.7467 30.0318 12.6C29.8851 12.44 29.8118 12.2533 29.8118 12.04C29.8118 11.76 29.9118 11.52 30.1118 11.32C30.3118 11.1067 30.5518 11 30.8318 11C31.0318 11 31.1985 11.0667 31.3318 11.2C31.4785 11.32 31.5518 11.48 31.5518 11.68ZM32.7518 15.64C30.1251 18.72 28.3785 20.26 27.5118 20.26C26.6851 20.26 26.2718 19.8733 26.2718 19.1C26.2718 18.4733 26.5185 17.7133 27.0118 16.82C27.1185 16.6067 27.2785 16.32 27.4918 15.96C27.6918 15.5867 27.9385 15.1333 28.2318 14.6C28.3918 14.32 28.5718 14.18 28.7718 14.18C28.8918 14.18 29.0318 14.2133 29.1918 14.28C29.3518 14.3333 29.4385 14.36 29.4518 14.36C29.5051 14.36 29.6251 14.2667 29.8118 14.08C29.9985 13.8933 30.1318 13.7867 30.2118 13.76L27.6718 18.6C27.5651 18.84 27.5118 19.0933 27.5118 19.36C27.5118 19.7067 27.6585 19.88 27.9518 19.88C28.2585 19.88 29.0651 19.22 30.3718 17.9C31.3318 16.9267 32.0718 16.1267 32.5918 15.5L32.7518 15.64ZM40.5384 15.64C39.5917 16.96 38.5517 18.02 37.4184 18.82C36.0317 19.78 34.6517 20.26 33.2784 20.26C31.9584 20.26 31.2984 19.6733 31.2984 18.5C31.2984 17.2467 31.7317 16.1867 32.5984 15.32C33.4517 14.44 34.5117 14 35.7784 14C36.085 14 36.3584 14.1 36.5984 14.3C36.8517 14.4867 36.9784 14.7333 36.9784 15.04C36.9784 15.3467 36.8517 15.62 36.5984 15.86C36.3584 16.1 36.085 16.22 35.7784 16.22C35.2984 16.22 35.0584 16.0467 35.0584 15.7C35.0584 15.42 35.125 15.1933 35.2584 15.02C35.4717 15.1933 35.665 15.28 35.8384 15.28C35.9584 15.28 36.0917 15.2 36.2384 15.04C36.385 14.88 36.4584 14.74 36.4584 14.62C36.4584 14.34 36.2317 14.2 35.7784 14.2C35.1784 14.2 34.4517 14.88 33.5984 16.24C32.785 17.5333 32.3784 18.5533 32.3784 19.3C32.3784 19.78 32.6784 20.02 33.2784 20.02C34.5717 20.02 35.9117 19.54 37.2984 18.58C38.4584 17.7667 39.485 16.74 40.3784 15.5L40.5384 15.64ZM48.3118 7.9C48.3118 8.84667 47.5585 10.1067 46.0518 11.68C44.6918 13.08 43.5385 13.9933 42.5918 14.42C42.5518 14.4867 42.4785 14.6 42.3718 14.76C42.2651 14.92 42.1251 15.1333 41.9518 15.4C43.0451 14.4667 43.9185 14 44.5718 14C45.1051 14 45.3718 14.26 45.3718 14.78C45.3718 15.5267 44.6718 16.2667 43.2718 17C43.5118 17.36 43.6318 17.62 43.6318 17.78C43.6318 17.9533 43.4918 18.3 43.2118 18.82C42.9318 19.3267 42.7918 19.6067 42.7918 19.66C42.7918 19.7667 42.8651 19.82 43.0118 19.82C43.4785 19.82 44.8651 18.38 47.1718 15.5L47.3318 15.64C46.7318 16.4 46.2451 17.0067 45.8718 17.46C45.5118 17.9133 45.2451 18.2333 45.0718 18.42C43.9251 19.6467 43.0585 20.26 42.4718 20.26C41.8851 20.26 41.5918 20.0133 41.5918 19.52C41.5918 19.32 41.7185 18.9467 41.9718 18.4C42.2385 17.8267 42.3718 17.48 42.3718 17.36C42.3718 17.2667 42.1718 17.2067 41.7718 17.18H41.0318C40.9518 17.3 40.8118 17.5467 40.6118 17.92C40.4118 18.28 40.1585 18.78 39.8518 19.42C39.6118 19.8733 39.3585 20.1 39.0918 20.1C39.0251 20.1 38.9185 20.08 38.7718 20.04C38.6251 20 38.5185 19.98 38.4518 19.98C38.3985 19.98 38.2785 20.0533 38.0918 20.2C37.8785 20.3733 37.7451 20.4733 37.6918 20.5C37.9585 20.02 38.2918 19.4 38.6918 18.64C39.0918 17.8667 39.5718 16.94 40.1318 15.86C40.4251 15.3 40.8251 14.64 41.3318 13.88C41.8385 13.12 42.4718 12.24 43.2318 11.24C45.2051 8.6 46.6251 7.28 47.4918 7.28C47.6785 7.28 47.8585 7.34 48.0318 7.46C48.2185 7.58 48.3118 7.72667 48.3118 7.9ZM47.3518 8.06C47.3518 7.78 47.2785 7.64 47.1318 7.64C46.7585 7.64 45.9851 8.56667 44.8118 10.42C44.2518 11.2733 43.8118 11.9933 43.4918 12.58C43.1718 13.1667 42.9585 13.62 42.8518 13.94C43.8918 13.3667 44.9118 12.3867 45.9118 11C46.8451 9.70667 47.3251 8.72667 47.3518 8.06ZM44.0518 15.1C44.0518 14.8467 43.9118 14.72 43.6318 14.72C43.2851 14.72 42.8251 15 42.2518 15.56C41.7451 16.04 41.3851 16.48 41.1718 16.88C41.8251 16.88 42.2651 16.84 42.4918 16.76C42.8785 16.6133 43.2185 16.4067 43.5118 16.14C43.8718 15.8067 44.0518 15.46 44.0518 15.1Z"
                  fill="currentColor"
                />
              </svg>
            </div>

            {/* WhatsApp Image */}
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/WhatsApp_icon.png/662px-WhatsApp_icon.png"
              className="whatsapp-main-icon"
              alt="whatsapp"
              style={styles.whatsappMainIcon}
            />

            {/* Chat Button */}
            <button style={styles.chatButton}>chat</button>
          </a>
        </div>
      </main>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
            'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
            sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        @media (max-width: 768px) {
          .main-content {
            flex-direction: column;
            gap: 48px !important;
            padding: 24px !important;
          }

          .left-section {
            text-align: center;
          }

          .contact-details-container {
            align-items: center;
          }

          .address-wrapper {
            padding-left: 40px;
            padding-right: 40px;
          }

          .heading {
            font-size: 24px;
          }

          .map-container {
            width: 100%;
          }

          .map-container iframe {
            width: 100% !important;
          }

          .right-section {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

const styles = {
  container: {
    flex: 1,
    width: "100%",
    position: "relative",
    minHeight: "100vh",
    backgroundColor: "#ffffff",
    marginTop:"60px",
  },

  main: {
    width: "100%",
    maxWidth: "1152px",
    marginLeft: "auto",
    marginRight: "auto",
    flex: 1,
    marginTop: "48px",
    marginBottom: "48px",
    color: "#475569",
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: "96px",
    paddingLeft: "24px",
    paddingRight: "24px",
    "@media (max-width: 768px)": {
      flexDirection: "column",
      gap: "48px",
    },
  },

  leftSection: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    placeItems: "center",
    textAlign: "start",
  },

  heading: {
    fontSize: "30px",
    fontWeight: "700",
    color: "#0f172a",
    textAlign: "start",
  },

  contactDetailsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    paddingLeft: "40px",
    paddingRight: "40px",
    alignItems: "flex-start",
  },

  addressWrapper: {
    marginBottom: "12px",
  },

  addressText: {
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#475569",
  },

  emailLink: {
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#475569",
    cursor: "pointer",
    transition: "color 0.2s ease",
  },

  whatsappLink: {
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    color: "#475569",
    cursor: "pointer",
    transition: "color 0.2s ease",
  },

  whatsappIcon: {
    width: "24px",
    height: "24px",
  },

  phoneIcon: {
    color: "#3b82f6",
  },

  mapContainer: {
    maxHeight: "112px",
    width: "100%",
  },

  iframe: {
    borderRadius: "12px",
    width: "100%",
    height: "100%",
    border: "none",
    minHeight: "200px",
  },

  rightSection: {
    flex: 1,
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  whatsappCtaLink: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    alignItems: "center",
    gap: "16px",
    justifyContent: "center",
    position: "relative",
    cursor: "pointer",
    textDecoration: "none",
  },

  svgContainer: {
    width: "104px",
    height: "104px",
    position: "absolute",
    top: "-40px",
    right: "16px",
    color: "#059669",
  },

  svgLogo: {
    width: "100%",
    height: "100%",
  },

  whatsappMainIcon: {
    width: "96px",
    height: "auto",
    marginTop: "16px",
  },

  chatButton: {
    borderColor: "#16a34a",
    color: "#16a34a",
    border: "2px solid #16a34a",
    maxWidth: "192px",
    width: "100%",
    paddingLeft: "16px",
    paddingRight: "16px",
    paddingTop: "8px",
    paddingBottom: "8px",
    borderRadius: "6px",
    backgroundColor: "transparent",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
};

export default Contact;