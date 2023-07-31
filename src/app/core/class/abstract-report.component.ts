import 'jspdf-autotable';
import jsPDF from 'jspdf';
import { DatePipe } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import { AbstractBaseComponent } from './abstract.base.component';
import { ReportGridFilter } from 'src/app/vendor/reports/models/reports.model';

@Component({
  template: ''
})
export class AbstractReportComponent extends AbstractBaseComponent implements OnDestroy {

  public pageTitle: string;
  public fileName: string;
  public headers: any[];
  public columns: any[];
  public data: any[] = [];
  public reportLoading: boolean;
  protected filter: ReportGridFilter = {};
  constructor(protected datePipe?: DatePipe) {
    super();
  }

  override ngOnDestroy(): void {
    super.ngOnDestroy();
  }

  protected reportLoadingStart() {
    this.reportLoading = true;
  }

  protected reportLoadingFinished() {
    this.reportLoading = false;
  }

  protected setTitle(title: string) {
    this.pageTitle = title;
  }

  protected setHeaders(headers: any[]) {
    this.headers = headers;
  }

  protected setData(data: any[] = []) {
    this.data = data;
  }

  protected setFileName(fileName: string = "") {
    if (fileName == "" || fileName == null) {
      this.fileName = new Date().toTimeString();
    } else {
      this.fileName = fileName;
    }
  }

  protected columnsToShow(colums: any[] = []) {
    this.columns = colums;
  }

  protected buildReport() {
    const doc: any = new jsPDF();
    const tableData: any[] = [];

    this.data.forEach(item => {
      const rowData = [];
      this.columns.forEach(column => {
        rowData.push(item[column].toString());
      });
      tableData.push(rowData);
    });

    let pageNumber = 1;

    const tableOptions = {
      startY: 20,
      headStyles: {
        fillColor: ["#bdbdbd"],
        textColor: [255, 255, 255]
      },
      styles: {
        lineColor: [0, 0, 0],
        lineWidth: 0.1,
        cellPadding: 2,
        fontSize: 10,
        cellWidth: 'auto'
      },
      didDrawPage: () => {
        doc.setFontSize(8);
        doc.text('Page ' + pageNumber, 10, doc.internal.pageSize.getHeight() - 10);
        pageNumber++;
      }
    };

    doc.text(this.pageTitle, doc.internal.pageSize.getWidth() / 2, 15, { align: 'center' });

    doc.autoTable({
      head: [this.headers],
      body: tableData,
      ...tableOptions
    });

    doc.save(this.fileName + '.pdf');
  }
}
