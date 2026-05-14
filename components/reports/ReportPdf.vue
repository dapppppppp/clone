<template>
  <div id="pdf-laporan-komplain" v-show="false">
    <v-row>
      <v-col cols="12">
        <table style="width: 100%; border: none; margin-bottom: 10px;">
          <tr>
            <td style="width: 100%; border: none !important; text-align: center;">
              <p class="main-title">LAPORAN PENGADUAN MASYARAKAT</p>
              <p class="sub-title">Jenis: {{ type === 'komplain' ? 'Komplain Masuk' : 'Komplain Diteruskan' }}</p>
              
              <p v-if="type !== 'komplain' && namaInstansi" class="sub-title">
                Instansi : {{ namaInstansi }}
              </p>
              
              <p class="current-date">Periode: {{ periode }}</p>
            </td>
          </tr>
        </table>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        
        <table v-if="type === 'komplain'" class="data-table report-table">
          <thead>
            <tr>
              <th style="width: 5%;">No</th>
              <th style="width: 10%;">No. Tiket</th>
              <th style="width: 10%;">Waktu Lapor</th>
              <th style="width: 10%;">Kategori</th>
              <th style="width: 25%;">Isi Laporan</th>
              <th style="width: 15%;">Lokasi</th>
              <th style="width: 10%;">Status</th>
              <th style="width: 15%;">Tanggapan</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="reportItems.length === 0">
              <td colspan="8" style="text-align: center;">Tidak ada data laporan.</td>
            </tr>
            <tr v-for="(item, index) in reportItems" :key="index">
              <td style="text-align: center;">{{ index + 1 }}</td>
              <td>{{ item.nomorTiket }}</td>
              <td style="text-align: center;">{{ item.waktuLaporan }}</td>
              <td>{{ item.kategori }}</td>
              <td>
                <span v-html="formatText(item.isiLaporan)"></span>
              </td>
              <td>{{ item.lokasi }}</td>
              <td style="text-align: center;">{{ item.status }}</td>
              <td><span v-html="formatText(item.tanggapanPetugas)"></span></td>
            </tr>
          </tbody>
        </table>

        <table v-else class="data-table report-table">
          <thead>
            <tr>
              <th style="width: 5%;">No</th>
              <th style="width: 10%;">No. Tiket</th>
              <th style="width: 10%;">Waktu Lapor</th>
              <th style="width: 10%;">Diteruskan</th>
              <th style="width: 15%;">Instansi Tujuan</th>
              <th style="width: 10%;">Status</th>
              <th style="width: 20%;">Isi Laporan</th>
              <th style="width: 20%;">Tanggapan Instansi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="reportItems.length === 0">
              <td colspan="8" style="text-align: center;">Tidak ada data laporan.</td>
            </tr>
            <tr v-for="(item, index) in reportItems" :key="index">
              <td style="text-align: center;">{{ index + 1 }}</td>
              <td>{{ item.nomorTiket }}</td>
              <td style="text-align: center;">{{ item.waktuLaporan }}</td>
              <td style="text-align: center;">{{ item.waktuDiteruskan }}</td>
              <td>{{ item.instansiTujuan }}</td>
              <td style="text-align: center;">{{ item.statusTiket }}</td>
              <td><span v-html="formatText(item.isiLaporan)"></span></td>
              <td><span v-html="formatText(item.tanggapanInstansi)"></span></td>
            </tr>
          </tbody>
        </table>

      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue';
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import htmlToPdfmake from "html-to-pdfmake";
import type { Content } from 'pdfmake/interfaces';

(pdfMake as any).vfs = (pdfFonts as any).vfs || (pdfFonts as any).pdfMake?.vfs || {};

const props = defineProps({
  reportItems: { type: Array as () => any[], default: () => [] },
  type: { type: String, default: 'komplain' },
  periode: { type: String, default: '-' },
  namaInstansi: { type: String, default: '' },
});

const configElement: any = ref({
  tableAutoSize: true, 
  defaultStyles: {
    table: { marginBottom: 10 },
    th: { fontSize: 9, bold: true, fillColor: '#eeeeee' },
    td: { fontSize: 9 },
    p: { margin: [0, 2, 0, 2] },
  },
  styles: {
    'main-title': { fontSize: 14, bold: true, alignment: 'center', marginBottom: 2 },
    'sub-title': { fontSize: 11, bold: true, alignment: 'center', marginBottom: 2 },
    'current-date': { fontSize: 10, alignment: 'center', marginBottom: 15 },
  },
});

const formatText = (text: string) => {
  if (!text) return '-';
  return text.replace(/\n/g, '<br>');
};

async function generateReport() {
  await nextTick();

  try {

  } catch (fontError) {
    console.warn("Menggunakan Default Font Roboto (Custom font tidak ditemukan)");
  }

  const elementDom = document.getElementById("pdf-laporan-komplain");
  if (!elementDom) {
    console.error("Elemen #pdf-laporan-komplain tidak ditemukan!");
    return;
  }

  const dataTables = elementDom.querySelectorAll('.data-table');
  dataTables.forEach(table => {
    table.setAttribute('border', '1');
    (table as HTMLElement).style.borderCollapse = 'collapse';
    (table as HTMLElement).style.width = '100%';

    const cells = table.querySelectorAll('th, td');
    cells.forEach(cell => {
      (cell as HTMLElement).style.border = '1px solid #444444';
      (cell as HTMLElement).style.padding = '4px 6px';
      (cell as HTMLElement).style.fontSize = '9px';
      (cell as HTMLElement).style.verticalAlign = 'top';
    });

    const headers = table.querySelectorAll('th');
    headers.forEach(th => {
      (th as HTMLElement).style.backgroundColor = '#d9edf7';
      (th as HTMLElement).style.color = '#000000';
      (th as HTMLElement).style.fontWeight = 'bold';
      (th as HTMLElement).style.textAlign = 'center';
      (th as HTMLElement).style.fontSize = '9px';
    });
  });

  const currentConfig = JSON.parse(JSON.stringify(configElement.value));
  let html: Content | Content[] = htmlToPdfmake(elementDom.innerHTML, currentConfig);

  const docDefinition: any = {
    content: html,
    styles: {
      ...currentConfig.styles,
    },
    defaultStyle: {
      fontSize: 9,
      color: '#000000'
    },
    pageOrientation: "landscape", 
    pageSize: "A4",
    pageMargins: [30, 30, 30, 30], 
  };

  const pdfDocGenerator = pdfMake.createPdf(docDefinition);
  pdfDocGenerator.getBuffer(function (buffer: any) {
    const blob = new Blob([buffer], { type: "application/pdf" });
    const url = window.URL.createObjectURL(blob);
    window.open(url, "_blank");
  });

  dataTables.forEach(table => {
    table.removeAttribute('border');
    (table as HTMLElement).style.borderCollapse = '';
    (table as HTMLElement).style.width = '';

    const cells = table.querySelectorAll('th, td');
    cells.forEach(cell => {
      (cell as HTMLElement).style.border = '';
      (cell as HTMLElement).style.padding = '';
      (cell as HTMLElement).style.fontSize = '';
      (cell as HTMLElement).style.verticalAlign = '';
    });

    const headers = table.querySelectorAll('th');
    headers.forEach(th => {
      (th as HTMLElement).style.backgroundColor = '';
      (th as HTMLElement).style.color = '';
      (th as HTMLElement).style.fontWeight = '';
      (th as HTMLElement).style.textAlign = '';
    });
  });
}

defineExpose({
  generateReport,
});
</script>

<style scoped>
#pdf-laporan-komplain {
  font-family: 'Times New Roman', Times, serif;
  font-size: 9px;
  color: #000;
}

.main-title {
  font-size: 16px;
  font-weight: bold;
  text-align: center;
}

.sub-title {
  font-size: 12px;
  font-weight: bold;
  text-align: center;
}

.current-date {
  font-size: 10px;
  text-align: center;
  margin-bottom: 15px;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 10px;
}

.data-table th,
.data-table td {
  border: 1px solid #000;
  padding: 4px;
}

:deep(.v-data-table__progress),
:deep(.v-data-table-footer) {
  display: none !important;
}
</style>