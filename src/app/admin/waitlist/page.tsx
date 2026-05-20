import { prisma } from "@/lib/prisma";

interface PageProps {
  searchParams: Promise<{ key?: string }>;
}

const gradeLabel: Record<string, string> = {
  "8": "Class 8",
  "9": "Class 9",
  "10": "Class 10",
  "11": "Class 11",
  "12": "Class 12",
  parent: "Parent",
};

export default async function AdminWaitlistPage({ searchParams }: PageProps) {
  const { key } = await searchParams;

  if (!key || key !== process.env.ADMIN_PASSWORD) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-3">
          <p className="font-display text-2xl text-foreground">Access denied.</p>
          <p className="text-sm text-muted">
            Add <code className="px-1.5 py-0.5 bg-surface rounded text-xs">?key=YOUR_ADMIN_PASSWORD</code> to the URL.
          </p>
        </div>
      </div>
    );
  }

  const entries = await prisma.waitlist.findMany({
    orderBy: { createdAt: "desc" },
  });

  const gradeCounts: Record<string, number> = {};
  for (const e of entries) {
    gradeCounts[e.grade] = (gradeCounts[e.grade] || 0) + 1;
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl text-foreground">
              boardly<span className="text-accent">.</span> waitlist
            </h1>
            <p className="text-sm text-muted mt-1">{entries.length} signups total</p>
          </div>
          <a
            href={`/api/admin/export?key=${key}`}
            className="h-9 px-4 text-sm font-medium rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors inline-flex items-center"
          >
            Export CSV
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {Object.entries(gradeCounts)
            .sort((a, b) => {
              const order = ["8", "9", "10", "11", "12", "parent"];
              return order.indexOf(a[0]) - order.indexOf(b[0]);
            })
            .map(([grade, count]) => (
              <div key={grade} className="bg-surface border border-border rounded-xl p-4 text-center">
                <p className="text-2xl font-display text-foreground">{count}</p>
                <p className="text-xs text-muted mt-1">{gradeLabel[grade] || grade}</p>
              </div>
            ))}
        </div>

        {/* Table */}
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-background/50">
                  <th className="px-4 py-3 text-left text-xs text-muted font-medium uppercase tracking-wider">Email</th>
                  <th className="px-4 py-3 text-left text-xs text-muted font-medium uppercase tracking-wider">WhatsApp</th>
                  <th className="px-4 py-3 text-left text-xs text-muted font-medium uppercase tracking-wider">Grade</th>
                  <th className="px-4 py-3 text-left text-xs text-muted font-medium uppercase tracking-wider">Source</th>
                  <th className="px-4 py-3 text-left text-xs text-muted font-medium uppercase tracking-wider">Signed up</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {entries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-background/40 transition-colors">
                    <td className="px-4 py-3 text-foreground">{entry.email}</td>
                    <td className="px-4 py-3 text-muted font-mono text-xs">+91 {entry.whatsapp}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-accent-muted text-accent text-xs rounded-full font-medium">
                        {gradeLabel[entry.grade] || entry.grade}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted text-xs">{entry.source || "—"}</td>
                    <td className="px-4 py-3 text-muted text-xs">
                      {new Date(entry.createdAt).toLocaleString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {entries.length === 0 && (
              <div className="py-16 text-center text-muted text-sm">
                No signups yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
