import PageHeader from "../../components/layout/PageHeader";
import ErrorState from "../../components/ui/ErrorState";
import { TableSkeleton } from "../../components/ui/LoadingSkeleton";
import TimetableGrid from "../../components/timetable/TimetableGrid";
import TimetableDayView from "../../components/timetable/TimetableDayView";
import { useAsync } from "../../hooks/useAsync";
import { timetableService } from "../../services/timetableService";

export default function TimetablePage() {
  const { data, loading, error, reload } = useAsync(() => timetableService.get(), []);

  return (
    <div>
      <PageHeader title="Timetable" description="Your weekly class schedule — Grade 12, Section A." />
      {loading && <TableSkeleton rows={6} cols={5} />}
      {error && <ErrorState onRetry={reload} description="We couldn't load your timetable." />}
      {!loading && !error && (
        <>
          <TimetableGrid timeSlots={data.timeSlots} days={data.days} entries={data.entries} />
          <TimetableDayView days={data.days} entries={data.entries} />
        </>
      )}
    </div>
  );
}
