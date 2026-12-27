import { createSelector } from '@reduxjs/toolkit';

export const selectContacts = state => state.contacts.items;

export const selectFilter = state => state.filter;

export const selectVisibleContacts = createSelector(
  [selectContacts, selectFilter],
  (contacts, filter) => {
    const normalizedFilter = filter.trim().toLowerCase();

    const digits = normalizedFilter.replace(/\D/g, '');
    return contacts.filter(({ name, phone }) =>
      name.toLowerCase().includes(normalizedFilter) ||
      (digits.length > 0 && String(phone).replace(/\D/g, '').includes(digits))
    );
  }
);

