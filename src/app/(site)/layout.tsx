import AnimatedBackground from "@/components/AnimatedBackground";
import Header from "@/components/Header";
import AnnouncementBar from "@/components/AnnouncementBar";
import Analytics from "@/components/Analytics";
import WhatsAppButton from "@/components/WhatsAppButton";
import MotionProvider from "@/components/motion/MotionProvider";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = getSettings();
  const announcementEnabled = Boolean(settings.announcement_enabled) && Boolean(settings.announcement_text);

  return (
    <MotionProvider>
      <div className="flex flex-col flex-1" id="top">
        <AnimatedBackground />
        {announcementEnabled && <AnnouncementBar text={settings.announcement_text} />}
        <Header announcementEnabled={announcementEnabled} />
        {children}
        <WhatsAppButton />
        <Analytics gaId={settings.ga_id} />
      </div>
    </MotionProvider>
  );
}
