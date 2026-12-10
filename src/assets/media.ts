import contactHappyDogImg from './images/contact_happy_dog_1796394767481.jpg';
import serviceAdestramentoImg from './images/service_adestramento_1796394766298.jpg';
import serviceBanhoTosaImg from './images/service_banho_tosa_1796394766123.jpg';
import serviceDaycareSocialImg from './images/service_daycare_social_1796394765166.jpg';
import serviceHospedagemSuiteImg from './images/service_hospedagem_suite_1796394764620.jpg';
import spaceCatLoungeImg from './images/space_cat_lounge_1796394766833.jpg';

const publicAsset = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
};

export const MEDIA_ASSETS = {
  heroVideo: publicAsset('assets/aistudio/sem_dar_zoom_6ce52aec_019c93d5.mp4'),
  aboutMeganPhoto: publicAsset(
    'assets/aistudio/SaveClip.App_946664172_17960245140309629_7052811242081736968_n_e131602c.jpg'
  ),
  groomingVideo: publicAsset(
    'assets/aistudio/SaveClip.App_AQOdlMOemRWw0c6S055Q8FNzR1vLvszFrJ_SmGq5govhxO4rbCon3q11fiZS9uPJgxYIqlQ3P1dySvtEQAFPuYiQ0YQFILtJeCSn2gA_d4ba672c.mp4'
  ),
  contactHappyDog: contactHappyDogImg,
  serviceAdestramento: serviceAdestramentoImg,
  serviceBanhoTosa: serviceBanhoTosaImg,
  serviceDaycareSocial: serviceDaycareSocialImg,
  serviceHospedagemSuite: serviceHospedagemSuiteImg,
  spaceCatLounge: spaceCatLoungeImg,
};
