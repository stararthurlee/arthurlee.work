import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PageTransition, FadeIn } from "@/components/layout/PageTransition";
import { useToast } from "@/hooks/use-toast";

// No backend on a static site, so the form opens the visitor's email client
// with everything pre-filled instead of POSTing to a server. Change this to
// your real inbox.
const CONTACT_EMAIL = "studioarthurlee@gmail.com";

const contactSchema = z.object({
  name: z.string().min(2, "Required"),
  email: z.string().email("Invalid email"),
  subject: z.string().min(2, "Required"),
  message: z.string().min(10, "Message too short"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    const body = `From: ${data.name} <${data.email}>\n\n${data.message}`;
    const mailtoUrl =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(`[Portfolio Inquiry] ${data.subject}`)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;

    toast({ title: "Opening your email app", description: "Finish sending the message from there." });
    reset();
  };

  return (
    <PageTransition className="pt-12 md:pt-24 pb-32 min-h-screen bg-background">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24">

          <FadeIn className="md:col-span-4">
            <div className="aspect-[3/4] w-full bg-muted mb-8 overflow-hidden">
              <img
                src={`${import.meta.env.BASE_URL}images/portrait.jpg`}
                alt="Arthur Lee"
                className="w-full h-full object-cover"
                style={{ pointerEvents: "none", userSelect: "none" }}
                onContextMenu={(e) => e.preventDefault()}
              />
            </div>

            <div className="space-y-6 text-sm">
              <div>
                <h3 className="text-muted-foreground mb-2">Education</h3>
                <p>B. Arch, The Cooper Union for the Advancement of Science and Art</p>
              </div>

              <div>
                <h3 className="text-muted-foreground mb-2">Social</h3>
                <a href="https://www.instagram.com/starthur.lee/" className="hover:underline underline-offset-4 block">Instagram</a>
                <a href="https://www.linkedin.com/in/arthur-lee-615157375/" className="hover:underline underline-offset-4 block">LinkedIn</a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="md:col-span-7 md:col-start-6 max-w-xl">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Name</label>
                  <input
                    type="text"
                    {...register("name")}
                    className={`w-full bg-transparent border-b ${errors.name ? 'border-destructive' : 'border-border'} pb-2 text-sm focus:outline-none focus:border-foreground transition-colors`}
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Email</label>
                  <input
                    type="email"
                    {...register("email")}
                    className={`w-full bg-transparent border-b ${errors.email ? 'border-destructive' : 'border-border'} pb-2 text-sm focus:outline-none focus:border-foreground transition-colors`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Subject</label>
                <input
                  type="text"
                  {...register("subject")}
                  className={`w-full bg-transparent border-b ${errors.subject ? 'border-destructive' : 'border-border'} pb-2 text-sm focus:outline-none focus:border-foreground transition-colors`}
                />
              </div>

              <div>
                <label className="block text-sm text-muted-foreground mb-2">Message</label>
                <textarea
                  rows={4}
                  {...register("message")}
                  className={`w-full bg-transparent border-b ${errors.message ? 'border-destructive' : 'border-border'} pb-2 text-sm focus:outline-none focus:border-foreground transition-colors resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="text-sm border border-border px-6 py-3 hover:bg-foreground hover:text-background transition-colors disabled:opacity-50"
              >
                {isSubmitting ? "Opening..." : "Submit Inquiry"}
              </button>
            </form>
          </FadeIn>

        </div>
      </div>
    </PageTransition>
  );
}
