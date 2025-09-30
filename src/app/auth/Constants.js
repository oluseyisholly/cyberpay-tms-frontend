// POST
export const CREATEBANK = "/banks";
export const CREATEHOST = "/Host";
export const CREATEKEY = "/Keys";
export const CREATELOGO = "/Logo";
export const CREATERECEIPT = "/Receipt";
export const CREATEUSER = "/users/tms-users";
export const CREATEADMIN = "/users/admin";
export const CREATEPASSWORD = "/users/create-password";
export const CREATEMERCHANTPASSWORD = "/merchants/create-password";
export const CHANGEPASSWORD = "/users/change-password";
export const CHANGEMERCHANTPASSWORD = "/merchants/change-password";
export const FORGOTPASSWORD = "/users/forgot-password";
export const FORGOTMERCHANTPASSWORD = "/merchants/forgot-password";
export const LOGIN = "/users/login";
export const LOGINVERIFY = "/users/login-verify";
export const MERCHANTLOGIN = "/merchants/login";
export const MERCHANTLOGINVERIFY = "/merchants/login-verify";
export const MERCHANTSVERIFY = "/merchants/verify";
export const CREATEBANKUSERS = "/users/bank-users";
export const BANKUSERSVERIFY = "/users/bank-users/verify";
export const BANKUSERSACTIVATE = "/users/bank-users/activate";
export const MERCHANTSACTIVATE = "/merchants/activate";
export const UPLOADISMERCHANTTERMINAL =
  "/merchants/upload-is-merchant-terminals";

export const CREATEMERCHANTS = "/merchants";
export const CREATEPROFILE = "/profile";
export const CREATEUPGRADE = "/Upgrade";
export const CREATETERMINAL = "/terminal";
export const UPLOADTERMINAL = "/terminal/upload";
export const UPLOADSTOCK = "/stock/upload";
export const CREATETERMINALREJECT = `/terminal/reject`;
export const CREATETERMINALACCEPT = `/terminal/accept`;
export const TERMINALBLOCKREJECT = `/terminal/block/reject`;
export const TERMINALBLOCKACCEPT = `/terminal/block/accept`;
export const TERMINALUNBLOCK = `/terminal/unblock`;
export const TERMINALBLOCK = `/terminal/block`;
export const CREATESTOCK = `/stock`;
export const CREATEBROADCAST = "/broadcast";
export const CREATECOMMS = "/comms";
export const CREATECURRENCY = "/currency";
export const CREATECALLHOME = "/CallHome";
export const CREATEVIRTUALACCT = `/virtual-account`;
export const CREATEREPORTSCHEDULER = `/reportScheduler/`;
export const RESENDOTP = `/users/resend-otp`;
export const RESENMERCHANTDOTP = `/merchants/resend-otp`;

export const PAYOUT = `/merchants/payout`;
export const NAMEENQUIRY = `/merchants/name-enquiry`;

// GET
export const GETBANK = "/banks/all";
export const GETNIGERIANBANK = "/banks/nigeria/all";

export const GETHOST = "/Host/all";
export const GETKEYS = "/Keys/all";
export const GETLOGO = "/logos/all";
export const GETRECEIPT = "/Receipt/all";
export const GETTRANSACTION = "/transactions/all";
export const GETMERCHANTTRANSACTION = "/transactions/merchant/all";
export const GETTRANSACTIONREPORT = "transactions/report";
export const GETTERMINALREPORT = "terminal/report";

export const GETMERCHANTTRANSACTIONREPORT = "/transactions/merchant/report";
export const GETMERCHANTS = "/merchants/all";
export const GETINSTANTSETTLEMENTMERCHANT = "/merchants/instantsettlement/";
export const GETPENDINGMERCHANTS = "/merchants/pending";
export const GETUSERS = "users/all";
export const GETADMIN = "users/admin";
export const GETPENDINGUSERS = "/users/bankUsers/pending";
export const GETBANKTRANSFER = "/bank-transactions/all";
export const GETBANKTRANSFERREPORT = "/bank-transactions/report";
export const GETMERCHANTBANKTRANSFER = "/bank-transactions/merchant/all";
export const GETMERCHANTBANKTRANSFERREPORT =
  "/bank-transactions/merchant/report";
export const GETCALLHOME = "call-home/all";
export const GETTERMINALSTATE = "terminal-state/all";
export const GETTERMINALSTATEREPORT = "/terminal-state/report";
export const GETMERCHANTTERMINALSTATE = "/terminal-state/merchant/all";
export const GETMERCHANTTERMINALSTATEREPORT = "/terminal-state/merchant/report";

export const GETINSTANTSETTLEMENTMERCHANTTERMINALS =
  "/instant-settlement-terminals/all";

  export const GETINSTANTSETTLEMENTMERCHANTTERMINAL=
  "/instant-settlement-terminals/:id";
export const GETINSTANTSETTLEMENTMERCHANTTERMINALSPERMERCHANT =
  "/instant-settlement-terminals/merchants/all";

export const GETINSTANTSETTLEMENTMERCHANTS = "/merchants/instant-settlement";
export const GETINSTANTSETTLEMENTMERCHANTSWALLETHISTORY =
  "/merchants/instantsettlement/wallet-history/";
export const GETINSTANTSETTLEMENTMERCHANTSWALLETHISTORYPERMERCHANT =
  "/merchants/instantsettlement/merchant/wallet-history/";

export const GETPROFILE = "/profile/all";
export const GETAUDITTRAIL = "/audit-trails/all";
export const GETBROADCAST = "/broadcasts/all";
export const GETUPGRADE = "/Upgrade/all";
export const GETTERMINAL = "/terminal/all";
export const GETEDITREQUESTTERMINAL = "/terminal/change-requests";
export const GETBLOCKREQUESTTERMINAL = "/terminal/block-requests";
export const GETDELETEREQUESTTERMINAL = "/terminal/delete-requests";
export const GETPENDINGTERMINAL = "/terminal/create-requests";
export const GETSTOCK = "/stocks/all";
export const GETCOMMS = "/comms/all";
export const GETALLTRANSACTIONS = "/dashboard/transactions";
export const GETMERCHANTTRANSACTIONS = "/dashboard/merchant/transactions";
export const GETVIRTUALACCOUNT = "/virtual-account/all";
export const GETTERMINALSUMMARY = "/dashboard/terminal";
export const GETMERCHANTTERMINALSUMMARY = "dashboard/merchant/terminal";
export const GETGRAPH = "/dashboard/graph";
export const GETMERCHANTGRAPH = "/dashboard/merchant/graph";
export const GETBANKSMETRICS = "/dashboard/graph/transaction-count";
export const GETMERCHANTBANKSMETRICS =
  "/dashboard/graph/merchant-transaction-count";
export const GETCARDTYPE = "/dashboard/cardtype-transactions";
export const GETMERCHANTCARDTYPE = "/dashboard/merchant/cardtype-transactions";
export const TOPTENERRORS = "/dashboard/top-10-errors";
export const MERCHANTTOPTENERRORS = "/dashboard/merchant/top-10-errors";
export const GETCURRENCY = "/currency/all";
export const GETLOGOBYMERCHANTID = `/logos/`;
export const GETREPORTSCHEDULER = `/reportScheduler/all`;

// PATCH
export const EDITBANK = `/banks/`;
export const EDITHOST = `/Host/`;
export const EDITKEY = `/Keys/`;
export const EDITRECEIPT = `/Receipt/`;
export const MODIFYUSER = `/users/`;
export const EDITPROFILE = `/profile/`;
export const EDITTERMINAL = `/terminal/`;
export const EDITTERMINALACCEPT = `/terminal/accept/`;
export const EDITTERMINALREJECT = `/terminal/reject/`;
export const EDITSTOCK = `/stock/`;
export const EDITVIRTUALACCT = `/virtual-account/`;
export const EDITBROADCAST = `/broadcast`;
export const EDITCOMMS = `/comms`;
export const EDITCURRENCY = `/currency`;
export const EDITCALLHOME = `/CallHome`;
export const EDITMERCHANTS = `/merchants/`;
export const EDITBANKUSER = `/users/bank-users/`;
export const EDITREPORTSCHEDULER = `/reportScheduler/`;

// DELETE
export const DELETEBANK = `/banks/`;
export const DELETEHOST = `/Host/`;
export const DELETEKEY = `/Keys/`;
export const DELETELOGO = `/Logo/`;
export const DELETERECEIPT = `/Receipt/`;
export const DELETEUSER = `/users/`;
export const DELETEPROFILE = `/profile/`;
export const DELETEUPGRADE = `/Upgrade/`;
export const DELETETERMINAL = `/terminal/`;
export const DELETESTOCK = `/stock/`;
export const DELETETERMINALREJECT = `/terminal/reject`;
export const DELETETERMINALACCEPT = `/terminal/accept`;
export const DELETEBROADCAST = `/broadcast`;
export const DELETECOMMS = `/comms`;
export const DELETECURRENCY = `/currency`;
export const DELETECALLHOME = `/CallHome`;
export const DELETEMERCHANTS = `/merchants/`;
export const DELETEISTERMINALS = `/merchants/delete-is-merchant-terminals/`;

export const DELETEREPORTSCHEDULER = `/reportScheduler/`;
