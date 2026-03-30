import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CalendarDays,
  Edit2,
  Hotel,
  Loader2,
  MapPin as MapPinIcon,
  RefreshCw,
  Save,
  Trash2,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "../context/LanguageContext";
import { useUser } from "../context/UserContext";
import { useCancelBooking, useGetBookings } from "../hooks/useQueries";
import { getBookingIds, removeBookingId } from "../utils/bookingStorage";

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700 border-amber-200",
  confirmed: "bg-green-100 text-green-700 border-green-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

export function BookingsPage() {
  const { t } = useLanguage();
  const { userId, setUserId } = useUser();
  const cancelBooking = useCancelBooking();

  const STATUS_LABEL: Record<string, string> = {
    pending: `⏳ ${t("pending")}`,
    confirmed: `✅ ${t("confirmed")}`,
    cancelled: `❌ ${t("cancelled")}`,
  };

  const STATUS_FILTERS = ["All", "pending", "confirmed", "cancelled"];

  const [bookingIds, setBookingIds] = useState<bigint[]>(() =>
    getBookingIds(userId),
  );
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingId, setEditingId] = useState(false);
  const [tempUserId, setTempUserId] = useState(userId);

  useEffect(() => {
    setBookingIds(getBookingIds(userId));
    setTempUserId(userId);
  }, [userId]);

  const { data: bookings, isLoading, refetch } = useGetBookings(bookingIds);

  const filtered = (bookings ?? []).filter(
    (b) => statusFilter === "All" || b.status === statusFilter,
  );

  const handleCancel = async (bookingId: bigint) => {
    try {
      await cancelBooking.mutateAsync(bookingId);
      removeBookingId(userId, bookingId);
      setBookingIds((prev) => prev.filter((id) => id !== bookingId));
      toast.success(t("cancelled"));
    } catch {
      toast.error("Failed to cancel booking");
    }
  };

  const handleSaveUserId = () => {
    setUserId(tempUserId.trim());
    setEditingId(false);
    toast.success("Traveler ID updated");
  };

  const getFilterLabel = (f: string) => {
    if (f === "All") return t("allBookings");
    return STATUS_LABEL[f] ?? f;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display font-extrabold text-3xl md:text-4xl text-foreground mb-2">
          📋 {t("myBookings")}
        </h1>
        <p className="text-muted-foreground mb-8">{t("bookingsSubtitle")}</p>

        {/* Travel ID Card */}
        <Card
          className="border-primary/30 bg-gradient-to-r from-amber-50 to-yellow-100 mb-8"
          data-ocid="bookings.user_card"
        >
          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
                    {t("myTravelId")}
                  </div>
                  {editingId ? (
                    <div className="flex items-center gap-2 mt-1">
                      <Input
                        value={tempUserId}
                        onChange={(e) => setTempUserId(e.target.value)}
                        className="h-8 text-sm w-44"
                        data-ocid="bookings.user_id_input"
                      />
                      <Button
                        size="sm"
                        className="h-8"
                        onClick={handleSaveUserId}
                        data-ocid="bookings.save_id_button"
                      >
                        <Save className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ) : (
                    <div className="font-display font-bold text-base">
                      {userId}
                    </div>
                  )}
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditingId(!editingId)}
                className="border-amber-300"
                data-ocid="bookings.edit_id_button"
              >
                <Edit2 className="h-4 w-4 mr-1" />{" "}
                {editingId ? t("cancel") : t("editId")}
              </Button>
            </div>
            <div className="mt-3 flex gap-4 text-sm">
              <span className="text-muted-foreground">
                {t("totalBookings")}{" "}
                <span className="font-semibold text-foreground">
                  {bookingIds.length}
                </span>
              </span>
              <span className="text-muted-foreground">
                {t("active")}{" "}
                <span className="font-semibold text-green-600">
                  {
                    (bookings ?? []).filter((b) => b.status !== "cancelled")
                      .length
                  }
                </span>
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Filter + Refresh */}
        <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
          <div className="flex gap-2 flex-wrap">
            {STATUS_FILTERS.map((f) => (
              <Button
                key={f}
                size="sm"
                variant={statusFilter === f ? "default" : "outline"}
                onClick={() => setStatusFilter(f)}
                className={
                  statusFilter === f ? "bg-primary text-primary-foreground" : ""
                }
                data-ocid="bookings.filter.tab"
              >
                {getFilterLabel(f)}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            data-ocid="bookings.refresh_button"
          >
            <RefreshCw className="h-4 w-4 mr-1" /> {t("refresh")}
          </Button>
        </div>

        {/* Bookings List */}
        {isLoading ? (
          <div
            className="flex justify-center py-16"
            data-ocid="bookings.loading_state"
          >
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : filtered.length > 0 ? (
          <div className="space-y-4">
            {filtered.map((booking, i) => (
              <motion.div
                key={booking.id.toString()}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                data-ocid={`bookings.item.${i + 1}`}
              >
                <Card className="border-border hover:shadow-md transition-all">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between flex-wrap gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                          {booking.bookingType === "hotel" ? (
                            <Hotel className="h-5 w-5 text-amber-600" />
                          ) : (
                            <MapPinIcon className="h-5 w-5 text-amber-600" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-display font-bold text-base capitalize">
                              {booking.bookingType === "hotel"
                                ? t("hotelsTitle")
                                : t("guidesTitle")}{" "}
                              #{booking.id.toString()}
                            </span>
                            <Badge
                              className={`text-xs ${STATUS_STYLES[booking.status] ?? "bg-muted text-foreground"} border`}
                            >
                              {STATUS_LABEL[booking.status] ?? booking.status}
                            </Badge>
                          </div>
                          <div className="mt-1.5 flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
                            <span className="flex items-center gap-1">
                              <CalendarDays className="h-3.5 w-3.5" />
                              <span>{booking.dateFrom}</span>
                              <span>→</span>
                              <span>{booking.dateTo}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      {booking.status !== "cancelled" && (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                              data-ocid={`bookings.cancel.item.${i + 1}`}
                            >
                              <Trash2 className="h-4 w-4 mr-1" />{" "}
                              {t("cancelBooking")}
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent data-ocid="bookings.cancel_dialog">
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                {t("cancelThisBooking")}
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                {t("cancelConfirmDesc")}
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel data-ocid="bookings.cancel_dialog_cancel_button">
                                {t("keepBooking")}
                              </AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleCancel(booking.id)}
                                className="bg-destructive text-destructive-foreground"
                                data-ocid="bookings.cancel_dialog_confirm_button"
                              >
                                {t("yesCancel")}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : bookingIds.length === 0 ? (
          <div
            className="text-center py-20 bg-card rounded-2xl border border-dashed border-border"
            data-ocid="bookings.empty_state"
          >
            <span className="text-6xl">✈️</span>
            <p className="mt-4 font-display font-bold text-xl">
              {t("noBookingsYet")}
            </p>
            <p className="text-muted-foreground mt-2 text-sm">
              {t("startPlanningAdventure")}
            </p>
            <div className="flex gap-3 justify-center mt-6">
              <Label className="text-sm text-muted-foreground">
                {t("explore")}:
              </Label>
              <a
                href="/hotels"
                className="text-primary underline text-sm font-medium"
              >
                {t("hotelsTitle")}
              </a>
              <a
                href="/guides"
                className="text-primary underline text-sm font-medium"
              >
                {t("guidesTitle")}
              </a>
            </div>
          </div>
        ) : (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="bookings.empty_state"
          >
            <span className="text-5xl">📋</span>
            <p className="mt-3 font-medium">{t("noFilteredBookings")}</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
