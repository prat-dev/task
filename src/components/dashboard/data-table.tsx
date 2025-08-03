"use client"

import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import type { Campaign } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { ArrowUpDown } from "lucide-react"

type SortConfig = {
    key: keyof Campaign;
    direction: 'ascending' | 'descending';
} | null;

export function DataTable({ data }: { data: Campaign[] }) {
  const [searchTerm, setSearchTerm] = React.useState("")
  const [sortConfig, setSortConfig] = React.useState<SortConfig>(null);
  const [currentPage, setCurrentPage] = React.useState(1)
  const itemsPerPage = 6

  const sortedData = React.useMemo(() => {
    let sortableItems = [...data];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  const filteredData = React.useMemo(() => {
    return sortedData.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [sortedData, searchTerm])

  const paginatedData = React.useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredData.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredData, currentPage, itemsPerPage])

  const totalPages = Math.ceil(filteredData.length / itemsPerPage)

  const requestSort = (key: keyof Campaign) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIndicator = (key: keyof Campaign) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ArrowUpDown className="ml-2 h-4 w-4 opacity-50" />;
    }
    return sortConfig.direction === 'ascending' ? '▲' : '▼';
  };

  return (
    <div className="space-y-4">
        <div className="p-4 bg-card rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Campaigns</h3>
            <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                    An overview of your marketing campaigns.
                </p>
                <div className="w-full max-w-sm">
                    <Input
                        placeholder="Filter campaigns..."
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value)
                            setCurrentPage(1)
                        }}
                        className="max-w-sm"
                    />
                </div>
            </div>
        </div>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead onClick={() => requestSort('name')} className="cursor-pointer">
                <div className="flex items-center">Name {getSortIndicator('name')}</div>
              </TableHead>
              <TableHead onClick={() => requestSort('status')} className="cursor-pointer">
                <div className="flex items-center">Status {getSortIndicator('status')}</div>
              </TableHead>
              <TableHead onClick={() => requestSort('budget')} className="cursor-pointer text-right">
                <div className="flex items-center justify-end">Budget {getSortIndicator('budget')}</div>
              </TableHead>
              <TableHead onClick={() => requestSort('conversions')} className="cursor-pointer text-right">
                <div className="flex items-center justify-end">Conversions {getSortIndicator('conversions')}</div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length > 0 ? (
                paginatedData.map((item) => (
                    <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>
                        <Badge
                            variant={item.status === 'completed' ? 'default' : item.status === 'active' ? 'secondary' : 'destructive'}
                            className={cn(item.status === 'active' && 'bg-emerald-500/20 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/10', 'border')}
                        >
                            {item.status}
                        </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                        {new Intl.NumberFormat("en-US", {
                            style: "currency",
                            currency: "USD",
                        }).format(item.budget)}
                        </TableCell>
                        <TableCell className="text-right">{item.conversions}</TableCell>
                    </TableRow>
                ))
            ) : (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        No results found.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <span className="text-sm text-muted-foreground">
          Page {currentPage} of {totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </Button>
      </div>
    </div>
  )
}
