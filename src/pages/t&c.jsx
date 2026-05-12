import React from "react";
import { Box, Container, Typography, Paper, Divider } from "@mui/material";
import { styled } from "@mui/material/styles";

const PageWrapper = styled(Box)(() => ({
  minHeight: "100vh",
  background: "linear-gradient(135deg, #020617 0%, #0f172a 100%)",
  padding: "40px 16px",
}));

const GlassCard = styled(Paper)(() => ({
  background: "rgba(255,255,255,0.06)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "24px",
  padding: "40px",
  color: "white",
  boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
}));

const Section = ({ title, children }) => (
  <Box mb={5}>
    <Typography variant="h5" fontWeight={700} mb={2} color="#22d3ee">
      {title}
    </Typography>
    <Typography variant="body1" sx={{ color: "#cbd5e1", lineHeight: 1.9 }}>
      {children}
    </Typography>
  </Box>
);

export default function TermsAndConditions() {
  return (
    <PageWrapper>
      <Container maxWidth="md">
        <GlassCard>
          <Typography variant="h3" fontWeight={800} mb={1}>
            SOZO Terms & Conditions
          </Typography>
          <Typography color="#94a3b8" mb={4}>
            Effective Date: May 2026
          </Typography>

          <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 4 }} />

          <Section title="1. Acceptance of Terms">
            By accessing or using SOZO, you agree to comply with and be legally bound by these Terms and Conditions. If you do not agree, you may not use the platform.
          </Section>

          <Section title="2. Platform Purpose">
            SOZO is a business networking and CRM platform that enables businesses to create profiles, manage staff, connect with other businesses, publish content, manage leads, and communicate within a professional ecosystem.
          </Section>

          <Section title="3. Eligibility">
            Users must be at least 18 years old or have legal capacity under applicable law. Businesses registering on SOZO represent that submitted information is accurate and lawful.
          </Section>

          <Section title="4. Account Responsibility">
            Users are responsible for safeguarding login credentials, maintaining accurate account information, and all activities conducted under their accounts.
          </Section>

          <Section title="5. Business Verification">
            SOZO may request verification documents including CAC registration, email verification, or phone verification to validate business authenticity.
          </Section>

          <Section title="6. Staff Management">
            Businesses may create, promote, demote, or remove staff accounts. Businesses are solely responsible for permissions granted to staff and all actions performed by them.
          </Section>

          <Section title="7. CRM and Customer Data">
            Businesses using CRM tools remain owners of customer data uploaded to SOZO. Users must only upload data they have lawful rights to process. SOZO acts as a software platform and not the owner of customer records.
          </Section>

          <Section title="8. Acceptable Use">
            Users may not use SOZO for fraud, impersonation, spam, harassment, misinformation, illegal commerce, malware distribution, or unauthorized data harvesting.
          </Section>

          <Section title="9. Content Ownership">
            Users retain ownership of content uploaded to SOZO but grant SOZO a limited license to host, display, distribute, and process such content for platform functionality.
          </Section>

          <Section title="10. Privacy">
            SOZO processes personal and business data according to its Privacy Policy. Users agree to data collection necessary for authentication, analytics, networking, and CRM operations.
          </Section>

          <Section title="11. Payments and Subscriptions">
            Paid features, subscriptions, or premium plans may be introduced. Fees are non-refundable unless required by applicable law or otherwise stated.
          </Section>

          <Section title="12. Suspension and Termination">
            SOZO may suspend or terminate accounts that violate platform rules, threaten security, or engage in abusive or unlawful behavior.
          </Section>

          <Section title="13. Intellectual Property">
            SOZO branding, software, interface designs, trademarks, and proprietary systems remain the exclusive intellectual property of SOZO unless otherwise stated.
          </Section>

          <Section title="14. Disclaimer of Warranties">
            SOZO is provided on an "as is" and "as available" basis without warranties of uninterrupted availability, fitness for a particular purpose, or error-free functionality.
          </Section>

          <Section title="15. Limitation of Liability">
            To the maximum extent permitted by law, SOZO shall not be liable for indirect, incidental, consequential, reputational, or financial damages arising from use of the platform.
          </Section>

          <Section title="16. Governing Law">
            These Terms shall be governed by and interpreted in accordance with applicable laws in the jurisdiction where SOZO is incorporated, unless otherwise required by law.
          </Section>

          <Section title="17. Changes to Terms">
            SOZO reserves the right to modify these Terms at any time. Continued use after updates constitutes acceptance of revised Terms.
          </Section>

          <Section title="18. Contact">
            For legal inquiries, support, or policy questions, contact SOZO through official communication channels listed on the platform.
          </Section>
        </GlassCard>
      </Container>
    </PageWrapper>
  );
}
