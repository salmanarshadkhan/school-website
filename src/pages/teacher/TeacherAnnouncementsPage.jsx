import { useAuth } from "../../context/AuthContext";
import AnnouncementsManager from "../../components/announcements/AnnouncementsManager";

export default function TeacherAnnouncementsPage() {
  const { user } = useAuth();
  return (
    <AnnouncementsManager
      title="Announcements"
      description="Post updates for your students and view school-wide announcements."
      author={user.name}
    />
  );
}
