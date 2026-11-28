import {describe,it,expect} from 'vitest';
import {safeInitials,safeWords,validateAppointment,type AppointmentInput} from '@/lib/orbit';
import {LANGUAGES,translations} from '@/lib/i18n-data';
import {getServiceIllustration} from '@/components/orbit/illustrations';
const valid:AppointmentInput={name:'Test Patient',phone:'+251912345678',email:'',service:'retina-care',date:'2026-12-10'};
describe('Defensive text handling',()=>{
 it('does not apply split to malformed testimonial names',()=>{expect(safeInitials({name:'Test'})).toBe('');expect(safeInitials(null)).toBe('');expect(safeWords(42)).toEqual([]);expect(safeInitials('Test Patient')).toBe('TP')});
});
describe('Appointment rules',()=>{
 it('requires a name',()=>{expect(validateAppointment({...valid,name:''}).name).toBeDefined()});
 it('requires a phone number',()=>{expect(validateAppointment({...valid,phone:''}).phone).toBeDefined()});
 it('allows an optional email',()=>{expect(validateAppointment(valid).email).toBeUndefined();expect(validateAppointment({...valid,email:'invalid'}).email).toBeDefined()});
 it('allows help choosing a service',()=>{expect(validateAppointment({...valid,service:'help'}).service).toBeUndefined();expect(validateAppointment({...valid,service:'unknown'}).service).toBeDefined()});
 it('requires a preferred date without inventing availability restrictions',()=>{expect(validateAppointment({...valid,date:''}).date).toBeDefined();expect(validateAppointment({...valid,date:'2026-12-13'}).date).toBeUndefined()});
});
describe('Multilingual support and illustrations',()=>{
 it('includes English, Amharic, Afan Oromo, and Tigrigna with Home navigation labels',()=>{
  expect(LANGUAGES.map((l)=>l.code)).toEqual(['en','am','om','ti']);
  for(const {code} of LANGUAGES){
   expect(translations[code].nav.home.length).toBeGreaterThan(0);
   expect(translations[code].eyeModel.parts.length).toBe(5);
  }
 });
 it('maps specialist services to matching ophthalmic illustrations',()=>{
  expect(getServiceIllustration('retina-care')).toBe('retina');
  expect(getServiceIllustration('glaucoma-care')).toBe('glaucoma');
  expect(getServiceIllustration('pediatric-eye-care')).toBe('pediatric');
  expect(getServiceIllustration('cornea-care')).toBe('cornea');
  expect(getServiceIllustration('eye-examinations')).toBe('optics');
 });
});