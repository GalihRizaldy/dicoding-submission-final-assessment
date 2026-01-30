/**
 * TODO
 * Selesaikan kode pembuatan class Inventory dengan ketentuan:
 * - Memiliki properti `items` untuk menampung daftar item dalam bentuk array.
 * - Memiliki method `addItem` untuk menambahkan item ke properti `items`.
 * - Memiliki method `removeItem` untuk menghapus item berdasarkan `id`.
 * - Memiliki method `listItems` untuk mengembalikan string yang merupakan informasi detail barang (dipanggil dari fungs `item.displayDetails()`).
 */

class Inventory {
  constructor() {
    this.items = [];
  }

  addItem(item) {
    this.items.push(item);
  }

  removeItem(id) {
    // Mencari indeks item berdasarkan ID
    const index = this.items.findIndex(item => item.id === id);

    // Jika item ditemukan, hapus dari array
    if (index !== -1) {
      this.items.splice(index, 1);
    }
  }

  listItems() {
    // Menggunakan map untuk memanggil displayDetails() pada setiap item
    // Kemudian menggunakan join('\n') untuk menggabungkan menjadi satu string dengan pemisah baris baru
    return this.items.map(item => item.displayDetails()).join('\n');
  }
}


// Jangan hapus kode di bawah ini!
export default Inventory;