import { useAuth } from "../../context/AuthContext";
import AnnouncementsManager from "../../components/announcements/AnnouncementsManager";

export default function AdminAnnouncementsPage() {
  const { user } = useAuth();
  return (
    <AnnouncementsManager
      title="Manage Announcements"
      description="Post and manage school-wide announcements for all students and staff."
      author={user.name}
    />
  );
}
