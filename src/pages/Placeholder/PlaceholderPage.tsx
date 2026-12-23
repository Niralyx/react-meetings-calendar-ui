import { ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button, EmptyState } from "../../components/common";
import { NAV_ICON_MAP } from "../../components/layout/Sidebar/sidebar.config";
import { getRouteMeta } from "../../routes/route.config";

export function PlaceholderPage() {
  const { pathname } = useLocation();
  const meta = getRouteMeta(pathname);
  const Icon = NAV_ICON_MAP[meta.icon];

  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="w-full max-w-md">
        <EmptyState
          icon={<Icon className="h-5 w-5" />}
          title={meta.title}
          description={`The ${meta.title} workspace view is not configured in this standalone Meetings preview.`}
          action={
            <Link to="/meetings">
              <Button variant="outline" leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}>
                Back to Meetings
              </Button>
            </Link>
          }
        />
      </div>
    </div>
  );
}
