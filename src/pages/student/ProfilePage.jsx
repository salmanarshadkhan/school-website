import { useState } from "react";
import { useForm } from "react-hook-form";
import { Pencil, Mail, Phone, Hash, School, Users2, CalendarDays, Droplet, MapPin } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card from "../../components/ui/Card";
import Avatar from "../../components/ui/Avatar";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { formatDate } from "../../utils/format";

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const toast = useToast();
  const [editOpen, setEditOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      phone: user?.phone || "",
      address: user?.address || "",
      guardianPhone: user?.guardianPhone || "",
    },
  });

  async function onSubmit(values) {
    await updateUser(values);
    toast.success("Your profile has been updated.");
    setEditOpen(false);
  }

  const infoItems = [
    { icon: Hash, label: "Student ID", value: user?.studentId },
    { icon: School, label: "Class", value: `${user?.className} — Section ${user?.section}` },
    { icon: Hash, label: "Roll Number", value: user?.rollNumber },
    { icon: CalendarDays, label: "Academic Session", value: user?.session },
    { icon: Mail, label: "Email", value: user?.email },
    { icon: Phone, label: "Phone", value: user?.phone },
    { icon: Users2, label: "Guardian", value: user?.guardianName },
    { icon: CalendarDays, label: "Date of Birth", value: formatDate(user?.dateOfBirth) },
    { icon: Droplet, label: "Blood Group", value: user?.bloodGroup },
    { icon: MapPin, label: "Address", value: user?.address },
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="My Profile" description="View and manage your personal information." />

      <Card className="mb-6">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <Avatar name={user?.name} size="xl" />
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-lg font-bold text-ink-900">{user?.name}</h2>
            <p className="text-sm text-ink-500">{user?.studentId}</p>
            <p className="text-sm text-ink-500">
              {user?.className} · Section {user?.section}
            </p>
          </div>
          <Button variant="secondary" icon={Pencil} onClick={() => setEditOpen(true)}>
            Edit Profile
          </Button>
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 font-display text-base font-semibold text-ink-900">Personal Information</h3>
        <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
          {infoItems.map((item) => (
            <div key={item.label}>
              <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-ink-400">
                <item.icon className="size-3.5" /> {item.label}
              </p>
              <p className="mt-1 text-sm font-medium break-words text-ink-900">{item.value || "—"}</p>
            </div>
          ))}
        </div>
      </Card>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Profile">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <p className="text-xs text-ink-500">
            Your name, student ID, class, and academic session are managed by the school administration and cannot
            be edited here.
          </p>
          <Input
            label="Phone Number"
            icon={Phone}
            error={errors.phone?.message}
            {...register("phone", {
              required: "Phone number is required.",
              pattern: { value: /^[+\d][\d\s-]{6,}$/, message: "Enter a valid phone number." },
            })}
          />
          <Input label="Guardian Phone Number" icon={Phone} {...register("guardianPhone")} />
          <Textarea label="Address" rows={2} {...register("address")} />
          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="secondary" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting}>
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
