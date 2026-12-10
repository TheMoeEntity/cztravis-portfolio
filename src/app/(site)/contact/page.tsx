import { Container } from "@/components/layout/Container";
import { MinimalFooter } from "@/components/layout/footers/MinimalFooter";
import { PageHeader } from "@/components/layout/PageHeader";
import { PAGE_TITLES } from "@/constants/copy";
import { ContactDetails } from "@/features/contact/components/ContactDetails";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { getSiteSettings } from "@/lib/sanity/siteSettings";
import { listOrPlaceholder } from "@/lib/utils/collectionUtils";
import { toCtaFooterProps } from "@/lib/utils/settingsUtils";
import { SERVICES_PLACEHOLDER } from "@/constants/placeholders";

export const metadata = { title: PAGE_TITLES.contact };

/**
 * Contact (Figma "Contact"): details beside the form, then the minimal
 * footer. Side by side from 1024px; below that the details sit above the
 * form, which also gives the large email address room to stay on one line.
 */
export default async function ContactPage() {
  const settings = await getSiteSettings();
  const { email, availability, socials } = toCtaFooterProps(settings);

  return (
    <>
      <main>
        <PageHeader title={PAGE_TITLES.contact} />
        <Container className="grid gap-16 pb-section lg:grid-cols-[520fr_728fr]">
          <ContactDetails
            email={email}
            availability={availability}
            replyTime={settings?.replyTime}
            socials={socials}
          />
          <ContactForm projectTypes={listOrPlaceholder(settings?.services, SERVICES_PLACEHOLDER)} />
        </Container>
      </main>
      <MinimalFooter />
    </>
  );
}
