import { useEffect, useRef } from "react";

export default function useMedicineReminders(visits) {
  const visitsRef = useRef(visits);

  // Keep visitsRef updated on every render
  useEffect(() => {
    visitsRef.current = visits;
  }, [visits]);

  useEffect(() => {
    // Request permission once
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    const pad = (n) => n.toString().padStart(2, "0");

    const checkReminders = () => {
      const now = new Date();
      const nowStr = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      const todayStr = now.toISOString().split("T")[0];

      visitsRef.current.forEach((v) => {
        v.medicines.forEach((m) => {
          m.schedule.forEach((s) => {
            // Make sure we only notify once
            if (
              s.date === todayStr &&
              s.time === nowStr &&
              s.status === "Pending" &&
              !s.notified
            ) {
              new Notification("Medicine Reminder", {
                body: `Time to take ${m.name}`,
              });
              // mark notified so it doesn't repeat
              s.notified = true;
            }
          });
        });
      });
    };

    const interval = setInterval(checkReminders, 5000); // check every 5 sec
    checkReminders();

    return () => clearInterval(interval);
  }, []);
}
