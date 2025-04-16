export const ACCOUNT_SERVICE_URI = import.meta.env.VITE_ACCOUNT_SERVICE_URL;
export const QUEUE_MGR_SERVICE_URI = import.meta.env.VITE_QUEUE_MGR_SERVICE_URL;
export const QUEUE_SERVICE_URI = import.meta.env.VITE_QUEUE_SERVICE_URL;

// Account Service Endpoints
export const REGISTER_URL = ACCOUNT_SERVICE_URI + '/register';
export const REGISTER_STAFF_URL = ACCOUNT_SERVICE_URI + '/register/staff';
export const CONFIRM_EMAIL_URL = ACCOUNT_SERVICE_URI + '/confirm-email';
export const CHANGE_PASSWORD_URL = ACCOUNT_SERVICE_URI + '/change-password';
export const LOGIN_URL = ACCOUNT_SERVICE_URI + '/login';
export const LOGOUT_URL = ACCOUNT_SERVICE_URI + '/logout';
export const SESSION_CHECK_URL = ACCOUNT_SERVICE_URI + '/session-check';
export const GET_PROFILE_URL = ACCOUNT_SERVICE_URI + '/account/profile';
export const GET_STAFF_ACCOUNTS_URL = ACCOUNT_SERVICE_URI + '/account/get';
export const EDIT_STAFF_STATUS_URL = ACCOUNT_SERVICE_URI + '/account/edit/status';
export const CREATE_COMPANY_URL = ACCOUNT_SERVICE_URI + '/company/create';
export const GET_COMPANIES_URL = ACCOUNT_SERVICE_URI + '/company/get';
export const GET_COMPANY_URL = ACCOUNT_SERVICE_URI + '/company/get/details';
export const EDIT_COMPANY_URL = ACCOUNT_SERVICE_URI + '/company/edit';
export const DEACTIVATE_COMPANY_URL = ACCOUNT_SERVICE_URI + '/company/deactivate';
export const CREATE_STORE_URL = ACCOUNT_SERVICE_URI + '/store/create';
export const GET_STORES_URL = ACCOUNT_SERVICE_URI + '/store/get';
export const GET_STORE_URL = ACCOUNT_SERVICE_URI + '/store/details';
export const GET_STORE_BY_ID_URL = ACCOUNT_SERVICE_URI + '/store/id';
export const EDIT_STORE_URL = ACCOUNT_SERVICE_URI + '/store/edit';
export const DEACTIVATE_STORE_URL = ACCOUNT_SERVICE_URI + '/store/deactivate';

// Queue Manager Service Endpoints
export const GET_CONFIG_QUEUE_TYPES = QUEUE_MGR_SERVICE_URI + '/config/queue-types';
export const GET_CONFIG_QUEUE_STATUS = QUEUE_MGR_SERVICE_URI + '/config/queue-status';
export const CREATE_STORE_QUEUE_URL = QUEUE_MGR_SERVICE_URI + '/queue/create';
export const GET_QUEUES_URL = QUEUE_MGR_SERVICE_URI + '/queue/get';
export const GET_QUEUE_DETAILS_URL = QUEUE_MGR_SERVICE_URI + '/queue/details';
export const GET_QUEUE_DETAILS_BY_Q_ID_URL = QUEUE_MGR_SERVICE_URI + '/queue/details/q_id';
export const EDIT_STORE_QUEUE_DETAILS_URL = QUEUE_MGR_SERVICE_URI + '/queue/edit/details';
export const EDIT_STORE_QUEUE_STATUS_URL = QUEUE_MGR_SERVICE_URI + '/queue/edit/status';
export const EDIT_STORE_QUEUE_ACTIVE_STATUS_URL =
  QUEUE_MGR_SERVICE_URI + '/queue/edit/active-status';

// Queue Service Endpoints
export const GET_CONFIG_RESERVATION_STATUS = QUEUE_SERVICE_URI + '/config/status';
export const CREATE_RESERVATION_URL = QUEUE_SERVICE_URI + '/reservation/join';
export const GET_RESERVATION_STATUS_URL = QUEUE_SERVICE_URI + '/reservation/status';
export const EDIT_RESERVATION_STATUS_URL = QUEUE_SERVICE_URI + '/reservation/status/edit';
export const GET_RESERVATION_WAITING_TIME_URL = QUEUE_SERVICE_URI + '/reservation/waiting-time';
export const GET_RESERVATION_WAIT_LIST_URL = QUEUE_SERVICE_URI + '/reservation/wait-list';
