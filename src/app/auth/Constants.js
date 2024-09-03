// POST
export const CREATEBANK = '/banks'
export const CREATEHOST= '/Host' 
export const CREATEKEY= '/Keys' 
export const CREATELOGO= '/Logo' 
export const CREATERECEIPT = '/Receipt'
export const CREATEUSER = '/users/tms-users'
export const CREATEADMIN = '/users/admin' 
export const CHANGEPASSWORD = '/users/change-password' 
export const FORGOTPASSWORD = '/users/forgot-password'


// GET
export const GETBANK = '/banks/all';
export const GETHOST = '/Host/all';
export const GETKEYS = '/Keys/all';
export const GETLOGO = '/logos/all';
export const GETRECEIPT = '/Receipt/all'; 
export const GETTRANSACTION = '/transactions/all'; 
export const GETMERCHANTS = '/merchants/all'; 
export const GETUSERS = 'users/all' 
export const GETBANKTRANSFER = 'bank-transactions/all' 
export const GETCALLHOME = 'call-home/all'
export const GETTERMINALSTATE = 'terminal-state/all'
export const GETPROFILE = '/profile/all'  
export const GETAUDITTRAIL = '/audit-trails/all'
export const GETBROADCAST = '/broadcasts/all' 
export const GETUPGRADE = '/Upgrade/all'
export const GETTERMINAL = '/terminal/all' 
export const GETSTOCK = '/stocks/all'
export const GETCOMMS = '/comms/all' 
export const GETALLTRANSACTIONS = '/dashboard/transactions'
export const GETVIRTUALACCOUNT = '/virtual-account/all'
export const GETTERMINALSUMMARY = '/dashboard/terminal'
export const GETGRAPH = '/dashboard/graph'
export const GETCARDTYPE = '/dashboard/cardtype-transactions'
export const TOPTENERRORS = '/dashboard/top-10-errors'

// PATCH
export const EDITBANK = `/banks/`
export const EDITHOST=`/Host/`
export const EDITKEY= `/Keys/` 
export const EDITRECEIPT = `/Receipt/`
export const MODIFYUSER = `/users/`



// DELETE
export const DELETEBANK = `/banks/`
export const DELETEHOST = `/Host/`
export const DELETEKEY= `/Keys/`
export const DELETELOGO= `/Logo/`
export const DELETERECEIPT = `/Receipt/`
export const DELETEUSER = `/users/`


