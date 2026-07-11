'use client';

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Send, Globe, FileWarning, Loader2 } from "lucide-react"

import { useEffect, useState } from 'react';
import { getPosts } from '@/services/posts';
import { Post } from '@/types/api';
import { Skeleton } from '@/components/ui/skeleton';

const columns = [
  {
    accessorKey: "time",
    header: "Time (Z)",
    cell: ({ row }: any) => <span className="font-mono text-xs">{row.getValue("time")}</span>,
  },
  {
    accessorKey: "source",
    header: "Source",
    cell: ({ row }: any) => {
      const source = row.getValue("source");
      const icon = source === "twitter" ? <MessageCircle className="w-3 h-3 text-[#1DA1F2]" /> :
                   source === "telegram" ? <Send className="w-3 h-3 text-[#0088cc]" /> :
                   source === "darkweb" ? <Globe className="w-3 h-3 text-destructive" /> :
                   <Globe className="w-3 h-3 text-muted-foreground" />;
      return <div className="flex items-center gap-1.5"><div className="bg-background border border-border p-1 rounded">{icon}</div><span className="text-xs uppercase">{source}</span></div>;
    },
  },
  {
    accessorKey: "author",
    header: "Author",
    cell: ({ row }: any) => <span className="text-xs font-mono text-secondary">{row.getValue("author")}</span>,
  },
  {
    accessorKey: "content",
    header: "Snippet",
    cell: ({ row }: any) => <span className="text-sm line-clamp-1">{row.getValue("content")}</span>,
  },
  {
    accessorKey: "keyword",
    header: "Match",
    cell: ({ row }: any) => <Badge variant="outline" className="font-mono text-[10px] bg-primary/10 text-primary border-primary/20">{row.getValue("keyword")}</Badge>,
  },
  {
    accessorKey: "risk",
    header: "Risk",
    cell: ({ row }: any) => {
      const risk = row.getValue("risk");
      const color = risk === "critical" ? "bg-destructive text-destructive-foreground" :
                    risk === "high" ? "bg-orange-500 text-white" :
                    risk === "medium" ? "bg-yellow-500 text-black" :
                    "bg-border text-foreground";
      return (
        <Badge className={`font-mono text-[10px] uppercase ${color} border-none`}>
          {risk}
        </Badge>
      );
    },
  },
];

export function EvidenceTable() {
  const [data, setData] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    getPosts()
      .then((res) => {
        if (mounted) setData(res.data);
      })
      .catch((err) => {
        if (mounted) setError(err);
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (error) {
    return (
      <div className="w-full h-24 flex items-center justify-center text-destructive font-mono text-sm">
        Error loading posts: {error.message}
      </div>
    );
  }

  return (
    <div className="w-full">
      <Table>
        <TableHeader className="bg-background sticky top-0 z-10">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="border-border hover:bg-transparent">
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id} className="text-xs font-mono uppercase text-muted-foreground h-8 py-1">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {isLoading ? (
            Array.from({ length: 10 }).map((_, i) => (
              <TableRow key={i} className="border-border">
                {columns.map((_, colIdx) => (
                  <TableCell key={colIdx} className="py-2.5">
                    <Skeleton className="h-4 w-full" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                className="border-border hover:bg-secondary/10 cursor-pointer transition-colors group"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="py-2.5">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
