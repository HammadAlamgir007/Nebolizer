import { ContactUs } from "@/components/sections/ContactUs"
import ClientLayout from "@/components/layout/ClientLayout"

export default function ContactPage() {
    return (
        <ClientLayout>
            <div className="pt-16">
                <ContactUs />
            </div>
        </ClientLayout>
    )
}
