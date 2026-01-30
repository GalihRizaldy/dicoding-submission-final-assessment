// Gunakan fungsi di bawah ini untuk menghasilkan id yang unik
function generateUniqueId() {
  return `_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * TODO: buatlah variabel yang menampung data orders
 * Menginisialisasi orders sebagai array kosong.
 */
let orders = [];

/**
 * Fungsi pembantu untuk menghitung totalPrice
 * @param {Array<{name: string, price: number}>} items
 * @returns {number}
 */
function calculateTotalPrice(items) {
  // Menggunakan method reduce untuk menjumlahkan semua harga item
  return items.reduce((total, item) => total + item.price, 0);
}

/**
 * TODO: selesaikan fungsi addOrder
 * Menambahkan pesanan baru ke dalam array orders.
 * @param {string} customerName
 * @param {Array<{name: string, price: number}>} items
 */
function addOrder(customerName, items) {
  const newOrder = {
    id: generateUniqueId(), // ID unik
    customerName: customerName,
    items: items,
    totalPrice: calculateTotalPrice(items), // Hitung total harga
    status: 'Menunggu', // Status awal
  };

  orders.push(newOrder);
}

/**
 * TODO: selesaikan fungsi updateOrderStatus
 * Memperbarui status pesanan berdasarkan orderId.
 * @param {string} orderId
 * @param {('Menunggu'|'Diproses'|'Selesai')} status
 */
function updateOrderStatus(orderId, status) {
  // Mencari pesanan berdasarkan ID
  const order = orders.find(order => order.id === orderId);

  // Jika pesanan ditemukan, perbarui status
  if (order) {
    order.status = status;
  }
}

/**
 * TODO: selesaikan fungsi calculateTotalRevenue dari order yang berstatus Selesai
 * Menghitung total pendapatan dari pesanan yang telah 'Selesai'.
 * @returns {number}
 */
function calculateTotalRevenue() {
  // 1. Filter: Hanya ambil pesanan dengan status 'Selesai'
  const completedOrders = orders.filter(order => order.status === 'Selesai');

  // 2. Reduce: Jumlahkan totalPrice dari pesanan yang sudah selesai
  return completedOrders.reduce((totalRevenue, order) => totalRevenue + order.totalPrice, 0);
}

/**
 * TODO: selesaikan fungsi deleteOrder
 * Menghapus pesanan dari array orders berdasarkan id.
 * @param {string} id
 */
function deleteOrder(id) {
  // Mencari indeks pesanan berdasarkan ID
  const index = orders.findIndex(order => order.id === id);

  // Jika pesanan ditemukan (index !== -1), hapus 1 elemen pada indeks tersebut
  if (index !== -1) {
    orders.splice(index, 1);
  }
}

export { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder };