import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Bell,
  CheckCheck,
  ClipboardList,
  Globe,
  ShieldAlert,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

type AlertCategory = "travel_tips" | "booking_updates" | "safety_alerts";

interface Alert {
  id: string;
  category: AlertCategory;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
}

const INITIAL_ALERTS: Alert[] = [
  {
    id: "tt1",
    category: "travel_tips",
    title: "Cherry Blossom Season in Japan",
    message:
      "Best time to visit Japan is late March to early May for spectacular cherry blossoms. Book at least 3 months in advance as hotels fill up fast.",
    time: "2 hours ago",
    isRead: false,
  },
  {
    id: "tt2",
    category: "travel_tips",
    title: "Pack Light for Southeast Asia",
    message:
      "When visiting Southeast Asia, pack lightweight and breathable clothing. The tropical climate means heavy luggage is your worst enemy.",
    time: "5 hours ago",
    isRead: false,
  },
  {
    id: "tt3",
    category: "travel_tips",
    title: "Europe Peak Season Booking",
    message:
      "Book hotels 3 months in advance for peak season Europe (June–August). Popular destinations like Santorini and Amalfi Coast sell out months ahead.",
    time: "1 day ago",
    isRead: true,
  },
  {
    id: "tt4",
    category: "travel_tips",
    title: "Currency Exchange Tips",
    message:
      "Always exchange currency at official banks or airport exchange counters. Avoid street-side exchangers to prevent scams. Use local ATMs for best rates.",
    time: "2 days ago",
    isRead: true,
  },
  {
    id: "tt5",
    category: "travel_tips",
    title: "Best Time for Maldives",
    message:
      "November to April is the dry season in the Maldives — ideal for snorkeling, diving, and beach holidays. Avoid monsoon months (May–October).",
    time: "3 days ago",
    isRead: true,
  },
  {
    id: "tt6",
    category: "travel_tips",
    title: "Travel Insurance Reminder",
    message:
      "Always purchase comprehensive travel insurance covering medical emergencies, flight cancellations, and lost luggage — especially for long-haul international trips.",
    time: "4 days ago",
    isRead: true,
  },
  {
    id: "bu1",
    category: "booking_updates",
    title: "Booking Confirmed ✅",
    message:
      "Your booking at Sakura Palace Hotel, Tokyo has been confirmed for April 5–10. Check-in time is 3:00 PM. Confirmation #RPM-2024-7821.",
    time: "1 hour ago",
    isRead: false,
  },
  {
    id: "bu2",
    category: "booking_updates",
    title: "Trip Reminder — 7 Days Away",
    message:
      "Reminder: Your Tokyo trip starts in 7 days. Ensure your passport is valid and check the latest entry requirements for Japan.",
    time: "3 hours ago",
    isRead: false,
  },
  {
    id: "bu3",
    category: "booking_updates",
    title: "Guide Booking Confirmed ✅",
    message:
      "Local guide Arjun Sharma has confirmed your city tour of Mumbai on March 30. Meeting point: Gateway of India, 9:00 AM.",
    time: "6 hours ago",
    isRead: false,
  },
  {
    id: "bu4",
    category: "booking_updates",
    title: "Early Check-In Available",
    message:
      "Good news! Early check-in from 12:00 PM is available at Grand Bosphorus Hotel, Istanbul for your stay on April 12–15.",
    time: "1 day ago",
    isRead: true,
  },
  {
    id: "bu5",
    category: "booking_updates",
    title: "Transport Booking Confirmed ✅",
    message:
      "Your Emirates flight from Dubai to Istanbul on April 11 (EK-101, 14:00) is confirmed. Web check-in opens 48 hours before departure.",
    time: "2 days ago",
    isRead: true,
  },
  {
    id: "sa1",
    category: "safety_alerts",
    title: "⚠️ Visa Requirements — Middle East",
    message:
      "Travel Advisory: Several Middle East countries require advance visa applications. Check official embassy websites at least 4 weeks before travel.",
    time: "30 minutes ago",
    isRead: false,
  },
  {
    id: "sa2",
    category: "safety_alerts",
    title: "🏥 Health Advisory — Africa Travel",
    message:
      "Ensure vaccinations for Yellow Fever, Hepatitis A & B, and Typhoid are up to date before visiting sub-Saharan Africa. Malaria prophylaxis recommended.",
    time: "4 hours ago",
    isRead: false,
  },
  {
    id: "sa3",
    category: "safety_alerts",
    title: "🌊 Monsoon Season Alert",
    message:
      "Monsoon season (June–September) affects travel across South and Southeast Asia. Coastal flooding possible in Bangladesh, Myanmar, and parts of India.",
    time: "1 day ago",
    isRead: true,
  },
  {
    id: "sa4",
    category: "safety_alerts",
    title: "🔒 Scam Awareness — Tourist Areas",
    message:
      "Be vigilant in crowded tourist areas. Common scams include taxi overcharging, fake ticket sellers, and distraction theft. Keep valuables secure.",
    time: "2 days ago",
    isRead: true,
  },
];

export function NotificationsPage() {
  const { t } = useLanguage();
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);
  const [activeTab, setActiveTab] = useState("all");

  const CATEGORY_META: Record<
    AlertCategory,
    { label: string; icon: React.ReactNode; color: string }
  > = {
    travel_tips: {
      label: t("travelTips"),
      icon: <Globe className="h-4 w-4" />,
      color: "bg-blue-100 text-blue-700 border-blue-200",
    },
    booking_updates: {
      label: t("bookingUpdates"),
      icon: <ClipboardList className="h-4 w-4" />,
      color: "bg-green-100 text-green-700 border-green-200",
    },
    safety_alerts: {
      label: t("safetyAlerts"),
      icon: <ShieldAlert className="h-4 w-4" />,
      color: "bg-red-100 text-red-700 border-red-200",
    },
  };

  const markRead = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isRead: true } : a)),
    );
  };

  const markAllRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, isRead: true })));
  };

  const unreadCount = alerts.filter((a) => !a.isRead).length;

  const filtered =
    activeTab === "all"
      ? alerts
      : alerts.filter((a) => a.category === activeTab);

  const categoryUnread = (cat: AlertCategory) =>
    alerts.filter((a) => a.category === cat && !a.isRead).length;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <h1 className="font-display font-extrabold text-3xl md:text-4xl text-foreground">
              🔔 {t("alertsTitle")}
            </h1>
            {unreadCount > 0 && (
              <Badge className="bg-accent text-accent-foreground text-sm px-2.5 py-0.5">
                {unreadCount} {t("unread")}
              </Badge>
            )}
          </div>
          {unreadCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={markAllRead}
              className="text-xs gap-1 border-amber-300 hover:bg-amber-50"
              data-ocid="notifications.mark_all_read_button"
            >
              <CheckCheck className="h-3.5 w-3.5" /> {t("markAllRead")}
            </Button>
          )}
        </div>
        <p className="text-muted-foreground mb-6">{t("alertsSubtitle")}</p>

        {/* Category Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 bg-amber-100 border border-amber-200 flex flex-wrap h-auto gap-1 p-1">
            <TabsTrigger
              value="all"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs"
              data-ocid="notifications.all.tab"
            >
              <Bell className="h-3.5 w-3.5 mr-1" />
              {t("allAlerts")} ({alerts.length})
            </TabsTrigger>
            <TabsTrigger
              value="travel_tips"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs"
              data-ocid="notifications.travel_tips.tab"
            >
              🌍 {t("travelTips")}
              {categoryUnread("travel_tips") > 0 && (
                <Badge className="ml-1.5 h-4 w-4 p-0 text-[10px] bg-accent text-accent-foreground">
                  {categoryUnread("travel_tips")}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="booking_updates"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs"
              data-ocid="notifications.booking_updates.tab"
            >
              📋 {t("bookingUpdates")}
              {categoryUnread("booking_updates") > 0 && (
                <Badge className="ml-1.5 h-4 w-4 p-0 text-[10px] bg-accent text-accent-foreground">
                  {categoryUnread("booking_updates")}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="safety_alerts"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs"
              data-ocid="notifications.safety_alerts.tab"
            >
              ⚠️ {t("safetyAlerts")}
              {categoryUnread("safety_alerts") > 0 && (
                <Badge className="ml-1.5 h-4 w-4 p-0 text-[10px] bg-accent text-accent-foreground">
                  {categoryUnread("safety_alerts")}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {["all", "travel_tips", "booking_updates", "safety_alerts"].map(
            (tab) => (
              <TabsContent key={tab} value={tab}>
                <AnimatePresence mode="popLayout">
                  <div className="space-y-3">
                    {filtered.length === 0 && (
                      <div
                        className="text-center py-16 text-muted-foreground"
                        data-ocid="notifications.empty_state"
                      >
                        <Bell className="h-12 w-12 mx-auto mb-3 text-primary/40" />
                        <p className="font-medium">{t("noAlertsInCategory")}</p>
                      </div>
                    )}
                    {filtered.map((alert, i) => {
                      const meta = CATEGORY_META[alert.category];
                      return (
                        <motion.div
                          key={alert.id}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 12 }}
                          transition={{ delay: i * 0.04 }}
                          data-ocid={`notifications.item.${i + 1}`}
                        >
                          <Card
                            className={`border transition-all ${
                              alert.isRead
                                ? "bg-card border-border"
                                : "bg-amber-50 border-amber-300 shadow-sm"
                            }`}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-start gap-3 flex-1 min-w-0">
                                  <div
                                    className={`mt-0.5 h-2.5 w-2.5 rounded-full flex-shrink-0 ${
                                      alert.isRead
                                        ? "bg-muted-foreground/30"
                                        : "bg-accent"
                                    }`}
                                  />
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap mb-1">
                                      <Badge
                                        className={`text-xs border ${meta.color}`}
                                      >
                                        {meta.icon}
                                        <span className="ml-1">
                                          {meta.label}
                                        </span>
                                      </Badge>
                                      <span className="text-xs text-muted-foreground">
                                        {alert.time}
                                      </span>
                                    </div>
                                    <p
                                      className={`text-sm font-semibold mb-1 ${
                                        alert.isRead
                                          ? "text-muted-foreground"
                                          : "text-foreground"
                                      }`}
                                    >
                                      {alert.title}
                                    </p>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                      {alert.message}
                                    </p>
                                  </div>
                                </div>
                                {!alert.isRead && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => markRead(alert.id)}
                                    className="text-xs text-secondary hover:text-secondary flex-shrink-0 gap-1"
                                    data-ocid={`notifications.mark_read.item.${i + 1}`}
                                  >
                                    <CheckCheck className="h-4 w-4" />
                                    <span className="hidden sm:inline">
                                      {t("markRead")}
                                    </span>
                                  </Button>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      );
                    })}
                  </div>
                </AnimatePresence>
              </TabsContent>
            ),
          )}
        </Tabs>
      </motion.div>
    </div>
  );
}
