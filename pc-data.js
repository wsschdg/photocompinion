/* ===== Photo Companion — shared prototype data layer =====
   All data lives in this browser's localStorage. No server, no real SMS.
   Clearing browser storage resets everything. */

const PC = {
  CODE: '123456',        // demo SMS code for any phone number
  ADMIN: 'admin123',     // demo admin password

  _read(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return v === null || v === undefined ? fallback : v;
    } catch (e) { return fallback; }
  },
  _write(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
  uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); },

  /* ===== Client account ===== */
  getUser() { return this._read('pc_user', null); },
  login(phone) {
    const u = { phone, name: 'Student ' + phone.slice(-4) };
    this._write('pc_user', u);
    return u;
  },
  logout() { localStorage.removeItem('pc_user'); },
  maskPhone(p) { return p.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'); },

  /* ===== Admin session ===== */
  isAdmin() { return sessionStorage.getItem('pc_admin') === '1'; },
  adminLogin() { sessionStorage.setItem('pc_admin', '1'); },
  adminLogout() { sessionStorage.removeItem('pc_admin'); },

  /* ===== Bookings (demo seeds + real ones from booking.html) ===== */
  getBookings() {
    let b = this._read('pc_bookings', null);
    if (!b) {
      b = [{
        id: 'demo-booking', name: 'Demo Li', email: 'demo@example.com',
        session: 'Mini Session (20 min, 10 photos)', pose: 'Casual',
        date: 'Sat, Dec 5', time: '3:30 PM', location: 'School campus',
        price: '10元', createdAt: 'Demo booking'
      }];
      this._write('pc_bookings', b);
    }
    return b;
  },
  addBooking(b) {
    const all = this.getBookings();
    b.id = this.uid();
    b.createdAt = new Date().toLocaleString();
    all.unshift(b);
    this._write('pc_bookings', all);
    return b;
  },

  /* ===== Albums (photographer uploads -> client downloads) ===== */
  getAlbums() {
    let a = this._read('pc_albums', null);
    if (!a) {
      a = [{
        id: 'demo-album', phone: '13800000001',
        title: 'Campus casual', date: 'Dec 2025',
        photos: [
          { src: 'assets/photo-03.jpg', name: 'campus-01.jpg' },
          { src: 'assets/photo-05.jpg', name: 'campus-02.jpg' },
          { src: 'assets/photo-08.jpg', name: 'campus-03.jpg' },
          { src: 'assets/photo-16.jpg', name: 'campus-04.jpg' }
        ]
      }];
      this._write('pc_albums', a);
    }
    return a;
  },
  saveAlbum(album) {
    const all = this.getAlbums();
    album.id = this.uid();
    album.createdAt = new Date().toLocaleString();
    all.unshift(album);
    this._write('pc_albums', all);
    return album;
  },
  deleteAlbum(id) {
    this._write('pc_albums', this.getAlbums().filter(a => a.id !== id));
  },
  albumsForPhone(phone) {
    return this.getAlbums().filter(a => a.phone === phone);
  }
};
