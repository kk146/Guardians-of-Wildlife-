import { describe, it, expect } from 'vitest';
import {
  validateVolunteerForm,
  validateContactForm,
  formatAadhaar,
} from '../utils/validation';

describe('Validation Utilities', () => {
  it('formats a 12-digit Aadhaar number into 4-4-4 groups', () => {
    expect(formatAadhaar('123456789012')).toBe('1234 5678 9012');
    expect(formatAadhaar('1234-5678-9012999')).toBe('1234 5678 9012');
  });

  it('requires a valid 12-digit Aadhaar number for Indian citizens', () => {
    const errors = validateVolunteerForm({
      fullName: 'Priya Nair',
      email: 'priya@example.com',
      phone: '9876543210',
      age: '26',
      state: 'Kerala',
      interest: 'Wildlife Rescue',
      citizenship: 'India',
      aadhaarNumber: '12345',
      motivation: 'I care deeply about conserving native wildlife habitats.',
      agreeTerms: true,
    });

    expect(errors.aadhaarNumber).toBeDefined();
    expect(errors.passportOrId).toBeUndefined();
  });

  it('passes validation when all volunteer fields including Aadhaar are valid', () => {
    const errors = validateVolunteerForm({
      fullName: 'Priya Nair',
      email: 'priya@example.com',
      phone: '9876543210',
      age: '26',
      state: 'Kerala',
      interest: 'Wildlife Rescue',
      citizenship: 'India',
      aadhaarNumber: '1234 5678 9012',
      motivation: 'I care deeply about conserving native wildlife habitats.',
      agreeTerms: true,
    });

    expect(Object.keys(errors)).toHaveLength(0);
  });

  it('requires Passport/National ID instead of Aadhaar for non-Indian volunteers', () => {
    const errors = validateVolunteerForm({
      fullName: 'Alex Mercer',
      email: 'alex@example.com',
      phone: '9876543210',
      age: '30',
      state: 'Goa',
      interest: 'Coastal Conservation',
      citizenship: 'Other',
      aadhaarNumber: '',
      passportOrId: 'P123',
      motivation: 'Excited to volunteer with coastal turtle hatchling drives.',
      agreeTerms: true,
    });

    expect(errors.aadhaarNumber).toBeUndefined();
    expect(errors.passportOrId).toBeDefined();
  });

  it('validates contact form fields properly', () => {
    const errors = validateContactForm({
      name: '',
      email: 'bad-email',
      phone: '123',
      category: '',
      subject: 'Hi',
      message: 'Short',
    });

    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.category).toBeDefined();
    expect(errors.subject).toBeDefined();
    expect(errors.message).toBeDefined();
  });
});
