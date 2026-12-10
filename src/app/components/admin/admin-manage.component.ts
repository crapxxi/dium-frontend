import { Component, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AuthService } from '../../services/auth.service';
import { AdminService } from '../../services/admin.service';
import { AdminUser, Venue } from '../../models/api.models';
import { apiErrorMessage } from '../../utils/http-error';

/** Админка: все заведения (управлять, удалить) и пользователи (найти, удалить). */
@Component({
  selector: 'app-admin-manage',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslateModule],
  templateUrl: './admin-manage.component.html',
})
export class AdminManageComponent implements OnInit {
  private adminService = inject(AdminService);
  private authService = inject(AuthService);
  private translate = inject(TranslateService);
  private platformId = inject(PLATFORM_ID);

  private readonly user = toSignal(this.authService.currentUser$, { initialValue: this.authService.currentUserValue });
  readonly isAdmin = computed(() => this.user()?.role === 'ADMIN');
  readonly myPhone = computed(() => this.user()?.phone);

  query = '';
  readonly venues = signal<Venue[]>([]);
  readonly users = signal<AdminUser[]>([]);
  readonly busy = signal(false);
  readonly errorMessage = signal('');
  readonly infoMessage = signal('');

  ngOnInit() {
    if (isPlatformBrowser(this.platformId) && this.isAdmin()) {
      this.loadVenues();
      this.search();
    }
  }

  loadVenues() {
    this.adminService.getVenues().subscribe({
      next: (venues) => this.venues.set(venues),
      error: (err) => this.errorMessage.set(apiErrorMessage(err, 'ERRORS.SERVER')),
    });
  }

  search() {
    this.adminService.searchUsers(this.query.trim()).subscribe({
      next: (users) => this.users.set(users),
      error: (err) => this.errorMessage.set(apiErrorMessage(err, 'ERRORS.SERVER')),
    });
  }

  deleteVenue(venue: Venue) {
    if (!confirm(this.translate.instant('ADMIN_MANAGE.CONFIRM_VENUE', { name: venue.name }))) return;
    this.run(this.adminService.deleteVenue(venue.id), () => {
      this.venues.update((list) => list.filter((v) => v.id !== venue.id));
      this.search();
    });
  }

  deleteUser(user: AdminUser) {
    const key = user.venueName ? 'ADMIN_MANAGE.CONFIRM_OWNER' : 'ADMIN_MANAGE.CONFIRM_USER';
    if (!confirm(this.translate.instant(key, { name: user.name, phone: user.phone, venue: user.venueName }))) return;
    this.run(this.adminService.deleteUser(user.id), () => {
      this.users.update((list) => list.filter((u) => u.id !== user.id));
      if (user.venueId) this.loadVenues();
    });
  }

  private run(request: ReturnType<AdminService['deleteUser']>, onDone: () => void) {
    this.errorMessage.set('');
    this.infoMessage.set('');
    this.busy.set(true);
    request.subscribe({
      next: () => {
        onDone();
        this.infoMessage.set('ADMIN_MANAGE.DELETED');
        this.busy.set(false);
      },
      error: (err) => {
        this.errorMessage.set(apiErrorMessage(err, 'ERRORS.SERVER'));
        this.busy.set(false);
      },
    });
  }
}
