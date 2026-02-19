import { Component, OnInit, VERSION } from '@angular/core';

import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { hierarchyData } from './testdata'; // Adjust the import path as needed
pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  generatePDF() {
    const documentDefinition = {
      content: [
        {
          table: {
            headerRows: 1,
            widths: ['*', '*', '*'],
            body: [
              // Parent Grid Header
              [
                { text: 'Parent Column 1', bold: true },
                { text: 'Parent Column 2', bold: true },
                { text: 'Parent Column 3', bold: true },
              ],

              // Parent Grid Row 1
              [
                'Parent Row 1 Data 1',
                'Parent Row 1 Data 2',
                'Parent Row 1 Data 3',
              ],

              // Child Grid for Row 1
              [
                {
                  colSpan: 3,
                  margin: [20, 0, 0, 0], // Left margin for child grid (20 units)
                  stack: [
                    {
                      text: 'Child Grid for Parent Row 1',
                      bold: true,
                      margin: [0, 5, 0, 5],
                    },
                    {
                      table: {
                        widths: ['*', '*'],
                        body: [
                          // Child Grid Header with Border
                          [
                            {
                              text: 'Child Column 1 (Parent Row 1)',
                              bold: true,
                              border: [true, true, true, true],
                            },
                            {
                              text: 'Child Column 2 (Parent Row 1)',
                              bold: true,
                              border: [true, true, true, true],
                            },
                          ],
                          // Child Grid Row 1
                          [
                            'Child Row 1 Data 1 (Parent Row 1)',
                            'Child Row 1 Data 2 (Parent Row 1)',
                          ],
                        ],
                      },
                      layout: 'lightHorizontalLines',
                      fillColor: '#f2f2f2', // Light gray background for child grid
                    },

                    // Nested Child Grid for Child Row 1
                    {
                      text: 'Nested Child Grid for Child Row 1',
                      bold: true,
                      margin: [0, 5, 0, 5],
                    },
                    {
                      table: {
                        widths: ['*', '*'],
                        body: [
                          // Nested Child Grid Header with Border
                          [
                            {
                              text: 'Nested Child Column 1',
                              bold: true,
                              border: [true, true, true, true],
                            },
                            {
                              text: 'Nested Child Column 2',
                              bold: true,
                              border: [true, true, true, true],
                            },
                          ],
                          // Nested Child Grid Row 1
                          [
                            'Nested Child Row 1 Data 1',
                            'Nested Child Row 1 Data 2',
                          ],
                          // Nested Child Grid Row 2
                          [
                            'Nested Child Row 2 Data 1',
                            'Nested Child Row 2 Data 2',
                          ],
                        ],
                      },
                      layout: 'lightHorizontalLines',
                      fillColor: '#e6e6e6', // Slightly darker gray background for deeper child grid
                      margin: [20, 0, 0, 0], // Left margin for nested child grid (20 units)
                    },
                  ],
                },
                '',
                '', // Empty cells to match the colspan
              ],

              // Parent Grid Row 2
              [
                'Parent Row 2 Data 1',
                'Parent Row 2 Data 2',
                'Parent Row 2 Data 3',
              ],

              // Child Grid for Row 2
              [
                {
                  colSpan: 3,
                  stack: [
                    {
                      text: 'Child Grid for Parent Row 2',
                      bold: true,
                      margin: [0, 5, 0, 5],
                    },
                    {
                      table: {
                        widths: ['*', '*'],
                        body: [
                          // Child Grid Header with Border
                          [
                            {
                              text: 'Child Column 1 (Parent Row 2)',
                              bold: true,
                              border: [true, true, true, true],
                            },
                            {
                              text: 'Child Column 2 (Parent Row 2)',
                              bold: true,
                              border: [true, true, true, true],
                            },
                          ],
                          // Child Grid Row 1
                          [
                            'Child Row 1 Data 1 (Parent Row 2)',
                            'Child Row 1 Data 2 (Parent Row 2)',
                          ],
                          // Child Grid Row 2
                          [
                            'Child Row 2 Data 1 (Parent Row 2)',
                            'Child Row 2 Data 2 (Parent Row 2)',
                          ],
                        ],
                      },
                      layout: 'lightHorizontalLines',
                      fillColor: '#f2f2f2', // Light gray background for child grid
                    },

                    // Nested Child Grid for Child Row 1
                    {
                      text: 'Nested Child Grid for Child Row 1 (Parent Row 2)',
                      bold: true,
                      margin: [0, 5, 0, 5],
                    },
                    {
                      table: {
                        widths: ['*', '*'],
                        body: [
                          // Nested Child Grid Header with Border
                          [
                            {
                              text: 'Nested Child Column 1 (Parent Row 2)',
                              bold: true,
                              border: [true, true, true, true],
                            },
                            {
                              text: 'Nested Child Column 2 (Parent Row 2)',
                              bold: true,
                              border: [true, true, true, true],
                            },
                          ],
                          // Nested Child Grid Row 1
                          [
                            'Nested Child Row 1 Data 1 (Parent Row 2)',
                            'Nested Child Row 1 Data 2 (Parent Row 2)',
                          ],
                          // Nested Child Grid Row 2
                          [
                            'Nested Child Row 2 Data 1 (Parent Row 2)',
                            'Nested Child Row 2 Data 2 (Parent Row 2)',
                          ],
                        ],
                      },
                      layout: 'lightHorizontalLines',
                      fillColor: '#e6e6e6', // Slightly darker gray background for nested child grid
                      margin: [20, 0, 0, 0], // Left margin for nested child grid (20 units)
                    },
                  ],
                  margin: [20, 0, 0, 0], // Left margin for child grid (20 units)
                },
                '',
                '',
              ],
            ],
          },
        },
      ],
    };

    pdfMake.createPdf(documentDefinition).open();
  }
}
