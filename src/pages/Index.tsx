import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TrafficMap from "@/components/TrafficMap";
import CommuterPanel from "@/components/CommuterPanel";
import OperatorPanel from "@/components/OperatorPanel";
import AuthorityPanel from "@/components/AuthorityPanel";
import SafetyPanel from "@/components/SafetyPanel";
import { TrafficProvider, useTraffic } from "@/hooks/useTraffic";
import {
  Activity,
  Eye,
  Radio,
  Shield,
  Heart,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import NanbaAssistant from "@/components/NanbaAssistant";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAuth } from "@/lib/auth-context";

type ViewMode = "commuter" | "operator" | "authority" | "safety";

const viewConfig = {
  commuter: { label: "Commuter", icon: Eye, description: "Your Route Intelligence" },
  operator: { label: "Operator", icon: Radio, description: "Sensor Network Monitor" },
  authority: { label: "Authority", icon: Shield, description: "Traffic Command Center" },
  safety: { label: "Safety", icon: Heart, description: "Women Safety Navigation" },
} as const;

function DashboardContent() {
  const { user } = useAuth();
  const role = user?.role || "commuter";
  const isMobile = useIsMobile();
  const { tickCount, trafficMode, setTrafficMode } = useTraffic();

  const availableViews: ViewMode[] = useMemo(() => {
    if (role === "commuter") return ["commuter", "authority", "safety"];
    return ["operator", "authority"];
  }, [role]);

  const [view, setView] = useState<ViewMode>(availableViews[0]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const [panelWidth, setPanelWidth] = useState(320);

  const startResizing = (e: React.MouseEvent) => {
    const startX = e.clientX;
    const startWidth = panelWidth;

    const onMouseMove = (moveEvent: MouseEvent) => {
      const newWidth = startWidth - (moveEvent.clientX - startX);
      if (newWidth > 260 && newWidth < 600) {
        setPanelWidth(newWidth);
      }
    };

    const stopResize = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", stopResize);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", stopResize);
  };

  return (
    <div className="flex flex-col h-full w-full bg-background overflow-hidden">

      {/* HEADER */}
      <header className="flex items-center justify-between px-4 py-2 border-b border-border bg-card/70 backdrop-blur shrink-0 z-40">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          <span className="font-mono text-sm font-bold">TRAFFIC INTEL</span>
          <span className="text-[10px] text-green-500">● LIVE</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-secondary/50 rounded p-0.5">
            {(["light", "moderate", "realistic", "heavy"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setTrafficMode(m)}
                className={`px-2 py-1 text-[10px] font-mono rounded ${
                  trafficMode === m
                    ? "bg-primary/20 text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <span className="text-xs text-muted-foreground">
            T+{tickCount * 2}s
          </span>
        </div>
      </header>

      {/* VIEW SWITCHER */}
      <div className="flex gap-2 px-3 py-2 border-b border-border bg-card/40 shrink-0 overflow-x-auto">
        {availableViews.map((v) => {
          const Icon = viewConfig[v].icon;
          return (
            <button
              key={v}
              onClick={() => {
                setView(v);
                if (isMobile) setPanelOpen(true);
              }}
              className={`flex items-center gap-1 px-3 py-1 text-xs font-mono rounded ${
                view === v
                  ? "bg-primary/15 text-primary border border-primary/40"
                  : "text-muted-foreground"
              }`}
            >
              <Icon size={14} />
              {viewConfig[v].label}
            </button>
          );
        })}
      </div>

     {/* MAIN */}
<div className="flex flex-1 overflow-hidden relative">

  {/* MAP */}
  <div className="flex-1 relative z-0">
    <TrafficMap />
  </div>

  {/* DESKTOP PANEL */}
  {!isMobile && !panelCollapsed && (
    <div
      style={{ width: panelWidth }}
      className="relative z-30 border-l border-border bg-card/70 backdrop-blur overflow-y-auto"
    >
      {/* RESIZER */}
      <div
        onMouseDown={startResizing}
        className="absolute left-0 top-0 h-full w-1 cursor-col-resize bg-border z-40"
      />

      {/* COLLAPSE BUTTON */}
      <button
        onClick={() => setPanelCollapsed(true)}
        className="absolute top-3 left-2 z-40 p-1 rounded bg-secondary"
      >
        <ChevronRight size={14} />
      </button>

      {view === "commuter" && <CommuterPanel />}
      {view === "operator" && <OperatorPanel />}
      {view === "authority" && <AuthorityPanel />}
      {view === "safety" && <SafetyPanel />}
    </div>
  )}

  {/* COLLAPSED BUTTON */}
  {!isMobile && panelCollapsed && (
    <button
      onClick={() => setPanelCollapsed(false)}
      className="absolute right-2 top-20 z-40 p-2 bg-card border rounded shadow"
    >
      <ChevronLeft size={16} />
    </button>
  )}

  {/* MOBILE FLOAT BUTTON */}
  {isMobile && (
    <button
      onClick={() => setPanelOpen(true)}
      className="absolute bottom-20 right-4 z-40 bg-primary text-white px-4 py-2 rounded-full shadow-lg"
    >
      Open Panel
    </button>
  )}

  {/* MOBILE BOTTOM SHEET */}
  {isMobile && (
    <AnimatePresence>
      {panelOpen && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-card overflow-y-auto"
        >
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <span className="text-sm font-mono">
              {viewConfig[view].description}
            </span>
            <button onClick={() => setPanelOpen(false)}>
              <X size={18} />
            </button>
          </div>

          {view === "commuter" && <CommuterPanel />}
          {view === "operator" && <OperatorPanel />}
          {view === "authority" && <AuthorityPanel />}
          {view === "safety" && <SafetyPanel />}
        </motion.div>
      )}
    </AnimatePresence>
  )}

  {/* FLOATING LEGEND */}
  <div className="absolute bottom-4 left-4 z-20 bg-card/80 backdrop-blur border border-border rounded-lg px-3 py-2 text-xs shadow-lg">
    <div className="font-mono text-muted-foreground">Traffic Zones</div>
    <div className="flex gap-2 mt-1">
      <span className="text-green-500">● Low</span>
      <span className="text-yellow-500">● Medium</span>
      <span className="text-red-500">● High</span>
    </div>
  </div>

  <NanbaAssistant />
</div>
    </div>
  );
}

const Index = () => (
  <TrafficProvider>
    <DashboardContent />
  </TrafficProvider>
);

export default Index;