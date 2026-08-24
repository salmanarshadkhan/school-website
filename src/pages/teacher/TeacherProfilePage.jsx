import { useState } from "react";
import { useForm } from "react-hook-form";
import { Pencil, Mail, Phone, Briefcase } from "lucide-react";
import PageHeader from "../../components/layout/PageHeader";
import Card from "../../components/ui/Card";
import Avatar from "../../components/ui/Avatar";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function TeacherProfilePage() {
  const { user, updateUser } = useAuth();
  const toast = useToast();
  const [editOpen, setEditOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({ defaultValues: { phone: user?.phone || "" } });

  async function onSubmit(values) {
    await updateUser(values);
    toast.success("Your profile has been updated.");
    setEditOpen(false);
  }

  const infoItems = [
    { icon: Briefcase, label: "Designation", value: user?.designation },
    { icon: Mail, label: "Email", value: user?.email },
    { icon: Phone, label: "Phone", value: user?.phone || "Not provided" },
  ];

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="My Profile" description="View and manage your personal information." />

      <Card className="mb-6">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <Avatar name={user?.name} size="xl" />
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-lg font-bold text-ink-900">{user?.name}</h2>
            <p className="text-sm text-ink-500 capitalize">{user?.role} · Salman International School</p>
          </div>
          <Button variant="secondary" icon={Pencil} onClick={() => setEditOpen(true)}>
            Edit Profile
          </Button>
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 font-display text-base font-semibold text-ink-900">Details</h3>
        <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
          {infoItems.map((item) => (
            <div key={item.label}>
              <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-ink-400">
                <item.icon className="size-3.5" /> {item.label}
              </p>
              <p className="mt-1 text-sm font-medium break-words text-ink-900">{item.value}</p>
            </div>
          ))}
        </div>
      </Card>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Profile">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Input label="Phone Number" icon={Phone} {...register("phone")} />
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
