'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Download, 
  FileText, 
  FileSpreadsheet, 
  FileImage,
  Settings,
  Check,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ExportFormat {
  value: string;
  label: string;
  icon: React.ReactNode;
  description: string;
}

export interface ExportOption {
  key: string;
  label: string;
  checked: boolean;
}

export interface ExportButtonProps {
  onExport?: (format: string, options: ExportOption[]) => void;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  formats?: ExportFormat[];
  options?: ExportOption[];
  title?: string;
  description?: string;
}

const defaultFormats: ExportFormat[] = [
  {
    value: 'csv',
    label: 'CSV',
    icon: <FileText className="h-4 w-4" />,
    description: 'Comma-separated values',
  },
  {
    value: 'excel',
    label: 'Excel',
    icon: <FileSpreadsheet className="h-4 w-4" />,
    description: 'Microsoft Excel format',
  },
  {
    value: 'pdf',
    label: 'PDF',
    icon: <FileImage className="h-4 w-4" />,
    description: 'Portable Document Format',
  },
];

export function ExportButton({
  onExport,
  className,
  disabled = false,
  loading = false,
  formats = defaultFormats,
  options = [],
  title = 'Export Data',
  description = 'Choose export format and options',
}: ExportButtonProps) {
  const [showDialog, setShowDialog] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState(formats[0]?.value || '');
  const [exportOptions, setExportOptions] = useState<ExportOption[]>(options);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!selectedFormat) return;

    setIsExporting(true);
    try {
      await onExport?.(selectedFormat, exportOptions);
      setShowDialog(false);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleOptionChange = (key: string, checked: boolean) => {
    setExportOptions((prev) =>
      prev.map((option) =>
        option.key === key ? { ...option, checked } : option
      )
    );
  };

  const selectedFormatInfo = formats.find((f) => f.value === selectedFormat);

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setShowDialog(true)}
        disabled={disabled || loading}
        className={className}
      >
        <Download className="h-4 w-4 mr-2" />
        {loading ? 'Exporting...' : 'Export'}
      </Button>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Format Selection */}
            <div className="space-y-3">
              <Label>Export Format</Label>
              <div className="grid gap-3">
                {formats.map((format) => (
                  <div
                    key={format.value}
                    className={cn(
                      'flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-colors',
                      selectedFormat === format.value
                        ? 'border-primary bg-primary/5'
                        : 'hover:bg-muted'
                    )}
                    onClick={() => setSelectedFormat(format.value)}
                  >
                    <div className="text-muted-foreground">{format.icon}</div>
                    <div className="flex-1">
                      <div className="font-medium">{format.label}</div>
                      <div className="text-sm text-muted-foreground">
                        {format.description}
                      </div>
                    </div>
                    {selectedFormat === format.value && (
                      <Check className="h-4 w-4 text-primary" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Export Options */}
            {exportOptions.length > 0 && (
              <div className="space-y-3">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  {exportOptions.map((option) => (
                    <div key={option.key} className="flex items-center space-x-2">
                      <Checkbox
                        id={option.key}
                        checked={option.checked}
                        onCheckedChange={(checked) =>
                          handleOptionChange(option.key, checked as boolean)
                        }
                      />
                      <Label htmlFor={option.key} className="text-sm">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleExport}
              disabled={!selectedFormat || isExporting}
            >
              {isExporting ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
                  Exporting...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  Export {selectedFormatInfo?.label}
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// Quick export button for common formats
export interface QuickExportButtonProps {
  format: string;
  onExport?: (format: string) => void;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  label?: string;
}

export function QuickExportButton({
  format,
  onExport,
  className,
  disabled = false,
  loading = false,
  label,
}: QuickExportButtonProps) {
  const getFormatIcon = (format: string) => {
    switch (format.toLowerCase()) {
      case 'csv':
        return <FileText className="h-4 w-4" />;
      case 'excel':
        return <FileSpreadsheet className="h-4 w-4" />;
      case 'pdf':
        return <FileImage className="h-4 w-4" />;
      default:
        return <Download className="h-4 w-4" />;
    }
  };

  const getFormatLabel = (format: string) => {
    switch (format.toLowerCase()) {
      case 'csv':
        return 'Export CSV';
      case 'excel':
        return 'Export Excel';
      case 'pdf':
        return 'Export PDF';
      default:
        return 'Export';
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => onExport?.(format)}
      disabled={disabled || loading}
      className={className}
    >
      {loading ? (
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        getFormatIcon(format)
      )}
      <span className="ml-2">
        {label || getFormatLabel(format)}
      </span>
    </Button>
  );
}

// Export dropdown with multiple formats
export interface ExportDropdownProps {
  onExport?: (format: string) => void;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  formats?: ExportFormat[];
}

export function ExportDropdown({
  onExport,
  className,
  disabled = false,
  loading = false,
  formats = defaultFormats,
}: ExportDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled || loading}
          className={className}
        >
          <Download className="h-4 w-4 mr-2" />
          {loading ? 'Exporting...' : 'Export'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Export Format</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {formats.map((format) => (
          <DropdownMenuItem
            key={format.value}
            onClick={() => onExport?.(format.value)}
            disabled={loading}
          >
            {format.icon}
            <span className="ml-2">{format.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}