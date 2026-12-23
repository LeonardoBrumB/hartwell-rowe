export const areas = [
  { id: "family", name: "Family law", tab: "Family", items: [
    ["Divorce and separation", "What happens first, what can be agreed out of court, and what a judge decides."],
    ["Custody and parenting plans", "Schedules, decisions and holidays written down in a way both homes can follow."],
    ["Child and spousal support", "How support is usually worked out and when it can be changed."],
    ["Prenuptial agreements", "Clear terms agreed before the wedding, with time for each side to get advice."]] },
  { id: "estate", name: "Wills and estates", tab: "Estates", items: [
    ["Wills and living trusts", "Who receives what, who looks after the children and who carries it out."],
    ["Powers of attorney", "Choosing who can act for you if you cannot."],
    ["Health care directives", "Your wishes about treatment, written before anyone has to guess."],
    ["Probate guidance", "The court steps after a death, explained one at a time."]] },
  { id: "business", name: "Small business", tab: "Business", items: [
    ["Forming a company", "Picking a structure and filing it correctly the first time."],
    ["Contract review", "What you are agreeing to, what is missing and what to push back on."],
    ["Commercial leases", "Rent, repairs, renewal and how to get out, before you sign."],
    ["Partner agreements", "Who owns what, who decides and what happens if someone leaves."]] },
  { id: "property", name: "Property", tab: "Property", items: [
    ["Buying a home", "Reading the contract and the title before closing day."],
    ["Selling a home", "Disclosures, offers and a clean handover."],
    ["Landlord and tenant", "Deposits, notices, repairs and what the lease really says."],
    ["Boundary disputes", "Surveys, easements and settling things with the neighbor."]] },
  { id: "work", name: "Work and employment", tab: "Work", items: [
    ["Offer and contract review", "Pay, bonus, non-compete and notice, in plain words."],
    ["Severance agreements", "What you give up when you sign, and what can still be negotiated."],
    ["Workplace disputes", "What to document and which deadlines apply."],
    ["Hiring your first employee", "The paperwork and duties that come with a payroll."]] },
  { id: "unsure", name: "Not sure yet", tab: "Not sure", items: [
    ["A letter arrived", "Bring it in. We read it with you and point out any deadline."],
    ["A dispute is starting", "What to keep, what not to send and who to talk to."],
    ["A second opinion", "A fresh look at a matter already in progress."],
    ["The right firm", "If the matter is not for us, we suggest where else to look."]] },
];
export const situations = [
  { id: "family", label: "A change in my family", bring: ["Dates that matter, such as the marriage or separation", "Any court papers you have received", "A short list of what worries you most"] },
  { id: "estate", label: "Planning what comes next", bring: ["Who you want to protect", "A rough list of property and accounts", "Any existing will or trust"] },
  { id: "business", label: "My business needs help", bring: ["The contract or lease in question", "Your company registration, if any", "What outcome you are hoping for"] },
  { id: "property", label: "A home or a property", bring: ["The contract, deed or lease", "Photos or a survey, if relevant", "Letters from the other side"] },
  { id: "work", label: "Something at work", bring: ["Your contract or offer letter", "Any notice or agreement you were handed", "A timeline of what happened"] },
  { id: "unsure", label: "I am not sure yet", bring: ["A few lines about the situation", "Any letters or deadlines"] },
];
