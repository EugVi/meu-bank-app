"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import {
  Eye,
  EyeOff,
  Menu,
  X,
  Home,
  PiggyBank,
  TrendingUp,
  FileText,
  Settings,
  HelpCircle,
  Shield,
  Bell,
  Calendar,
  Search,
  Filter,
  Download,
  Phone,
  Mail,
  MessageCircle,
  Lock,
  User,
  Target,
  BarChart3,
  Send,
  CheckCircle,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/components/ui/use-toast"

interface Transaction {
  id: string
  type: "send" | "receive"
  amount: number
  description: string
  businessType: string
  date: string
  status: "completed" | "pending" | "processing"
  recipient?: string
}

const generateRealisticTransactions = (): Transaction[] => {
  const transactions: Transaction[] = []
  const now = new Date()
  let runningBalance = 0
  const targetBalance = 817090.6

  // Transações históricas grandes que explicam o saldo alto
  const majorTransactions = [
    {
      amount: 250000,
      description: "Real Estate Investment - Property sale commission",
      businessType: "Investment",
      daysAgo: 45,
      type: "receive" as const,
    },
    {
      amount: 180000,
      description: "Cryptocurrency Trading - Bitcoin position closure",
      businessType: "Cryptocurrency",
      daysAgo: 38,
      type: "receive" as const,
    },
    {
      amount: 150000,
      description: "Business Acquisition - Tech startup sale",
      businessType: "Investment",
      daysAgo: 32,
      type: "receive" as const,
    },
    {
      amount: 95000,
      description: "Stock Trading - NVIDIA shares profit taking",
      businessType: "Trade",
      daysAgo: 28,
      type: "receive" as const,
    },
    {
      amount: 75000,
      description: "Consulting Contract - Fortune 500 strategic advisory",
      businessType: "Consulting",
      daysAgo: 25,
      type: "receive" as const,
    },
    {
      amount: 45000,
      description: "Software Sales - Enterprise SaaS annual contract",
      businessType: "Software Sales",
      daysAgo: 22,
      type: "receive" as const,
    },
    {
      amount: 35000,
      description: "Digital Products - Online course launch revenue",
      businessType: "Digital Products",
      daysAgo: 18,
      type: "receive" as const,
    },
  ]

  // Adicionar transações principais
  majorTransactions.forEach((txn, index) => {
    const transactionDate = new Date(now)
    transactionDate.setDate(transactionDate.getDate() - txn.daysAgo)

    transactions.push({
      id: `txn_major_${index}`,
      type: txn.type,
      amount: txn.amount,
      description: txn.description,
      businessType: txn.businessType,
      date: transactionDate.toISOString(),
      status: "completed",
    })

    runningBalance += txn.amount
  })

  // Transações menores para completar o saldo
  const smallerTransactions = [
    { amount: 12500, description: "Dropshipping - Q4 holiday sales surge", businessType: "Dropshipping", daysAgo: 15 },
    {
      amount: 8900,
      description: "Affiliate Marketing - Amazon partnership bonus",
      businessType: "Affiliate Marketing",
      daysAgo: 12,
    },
    { amount: 6750, description: "E-commerce - Black Friday weekend sales", businessType: "E-commerce", daysAgo: 10 },
    { amount: 5200, description: "Trade - Gold futures contract profit", businessType: "Trade", daysAgo: 8 },
    {
      amount: 4800,
      description: "Investment - Dividend payment from portfolio",
      businessType: "Investment",
      daysAgo: 6,
    },
    {
      amount: 3900,
      description: "Consulting - Technical implementation project",
      businessType: "Consulting",
      daysAgo: 5,
    },
    {
      amount: 2800,
      description: "Digital Products - Premium template sales",
      businessType: "Digital Products",
      daysAgo: 4,
    },
    {
      amount: 1950,
      description: "Software Sales - Monthly SaaS subscriptions",
      businessType: "Software Sales",
      daysAgo: 3,
    },
    {
      amount: 1200,
      description: "Online Course - Advanced trading masterclass",
      businessType: "Online Course",
      daysAgo: 2,
    },
    {
      amount: 890,
      description: "Cryptocurrency - DeFi yield farming rewards",
      businessType: "Cryptocurrency",
      daysAgo: 1,
    },
  ]

  smallerTransactions.forEach((txn, index) => {
    const transactionDate = new Date(now)
    transactionDate.setDate(transactionDate.getDate() - txn.daysAgo)

    transactions.push({
      id: `txn_small_${index}`,
      type: "receive",
      amount: txn.amount,
      description: txn.description,
      businessType: txn.businessType,
      date: transactionDate.toISOString(),
      status: "completed",
    })

    runningBalance += txn.amount
  })

  // Algumas transações de saída para realismo
  const outgoingTransactions = [
    {
      amount: 15000,
      description: "Business Investment - Equipment purchase",
      businessType: "Business Expense",
      daysAgo: 20,
    },
    { amount: 8500, description: "Tax Payment - Quarterly business taxes", businessType: "Tax Payment", daysAgo: 16 },
    {
      amount: 5200,
      description: "Transfer to BAI Luis Zacarias - Monthly payment",
      businessType: "Transfer",
      daysAgo: 14,
    },
    {
      amount: 3800,
      description: "Office Rent - Premium business location",
      businessType: "Business Expense",
      daysAgo: 11,
    },
    {
      amount: 2900,
      description: "Marketing Campaign - Digital advertising spend",
      businessType: "Marketing",
      daysAgo: 7,
    },
    {
      amount: 1500,
      description: "Professional Services - Legal consultation",
      businessType: "Professional Services",
      daysAgo: 3,
    },
  ]

  outgoingTransactions.forEach((txn, index) => {
    const transactionDate = new Date(now)
    transactionDate.setDate(transactionDate.getDate() - txn.daysAgo)

    transactions.push({
      id: `txn_out_${index}`,
      type: "send",
      amount: txn.amount,
      description: txn.description,
      businessType: txn.businessType,
      date: transactionDate.toISOString(),
      status: "completed",
      recipient: txn.businessType === "Transfer" ? "BAI Luis Zacarias" : "Business Partner",
    })

    runningBalance -= txn.amount
  })

  // Ajuste final para atingir exatamente $817,090.60
  const difference = targetBalance - runningBalance
  if (Math.abs(difference) > 0.01) {
    const adjustmentDate = new Date(now)
    adjustmentDate.setDate(adjustmentDate.getDate() - 1)

    transactions.push({
      id: `txn_adjustment`,
      type: difference > 0 ? "receive" : "send",
      amount: Math.abs(difference),
      description:
        difference > 0 ? "Investment - Portfolio rebalancing adjustment" : "Business Expense - Operational adjustment",
      businessType: difference > 0 ? "Investment" : "Business Expense",
      date: adjustmentDate.toISOString(),
      status: "completed",
    })
  }

  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

const generateBalanceHistory = (currentBalance: number) => {
  const history = []
  const now = new Date()
  let balance = currentBalance

  // Generate 30 days of balance history
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)

    // Add some realistic fluctuation
    const change = (Math.random() - 0.5) * 10000 // Random change between -5000 and +5000
    balance += change

    history.push({
      date: date.toISOString().split("T")[0],
      balance: Math.max(balance, 50000), // Keep minimum balance reasonable
    })
  }

  // Ensure the last entry matches current balance
  history[history.length - 1].balance = currentBalance

  return history
}

export default function Dashboard() {
  const [isAppLoading, setIsAppLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [loadingMessage, setLoadingMessage] = useState("Initializing SecureBank...")

  const [showBalance, setShowBalance] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("showBalance") !== "false"
    }
    return true
  })

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("transactions")
      return saved ? JSON.parse(saved) : generateRealisticTransactions()
    }
    return generateRealisticTransactions()
  })

  const [selectedFilter, setSelectedFilter] = useState("all")
  const [dateRange, setDateRange] = useState({ from: "", to: "" })
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [showNewAccountDialog, setShowNewAccountDialog] = useState(false)
  const [showInvestmentDialog, setShowInvestmentDialog] = useState(false)
  const [showProfileDialog, setShowProfileDialog] = useState(false)
  const [showPasswordDialog, setShowPasswordDialog] = useState(false)
  const [showChatDialog, setShowChatDialog] = useState(false)
  const [selectedFAQ, setSelectedFAQ] = useState<string | null>(null)
  const [profileData, setProfileData] = useState({
    name: "Eugénio Nangacovie",
    email: "eugenio.nangacovie@email.com",
    phone: "+1 (555) 123-4567",
  })

  const [monthlyTransferUsed, setMonthlyTransferUsed] = useState(() => {
    if (typeof window !== "undefined") {
      return Number(localStorage.getItem("monthlyTransferUsed") || "0")
    }
    return 0
  })

  const [transferDialogOpen, setTransferDialogOpen] = useState(false)
  const [transferAmount, setTransferAmount] = useState("")
  const [transferMemo, setTransferMemo] = useState("")
  const [isTransferring, setIsTransferring] = useState(false)
  const [transferSuccess, setTransferSuccess] = useState(false)

  const [currentBalance, setCurrentBalance] = useState(() => {
    if (typeof window !== "undefined") {
      return Number(localStorage.getItem("currentBalance") || "817090.6")
    }
    return 817090.6
  })

  const [selectedCurrency, setSelectedCurrency] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("selectedCurrency") || "USD"
    }
    return "USD"
  })

  const [balanceEditorOpen, setBalanceEditorOpen] = useState(false)
  const [balanceAction, setBalanceAction] = useState<"increase" | "decrease">("increase")
  const [balanceAmount, setBalanceAmount] = useState("")
  const [selectedBusinessType, setSelectedBusinessType] = useState("")
  const [customDescription, setCustomDescription] = useState("")
  const [isProcessingBalance, setIsProcessingBalance] = useState(false)
  const [clickCount, setClickCount] = useState(0)

  const [balanceHistory] = useState(() => generateBalanceHistory(currentBalance))
  const [activeTab, setActiveTab] = useState("overview")
  const [balanceVisible, setBalanceVisible] = useState(false)

  const [currentSection, setCurrentSection] = useState("overview")
  const [showAllTransactions, setShowAllTransactions] = useState(false)
  const [securityDetailsOpen, setSecurityDetailsOpen] = useState(false)

  const [monthlyLimitClicks, setMonthlyLimitClicks] = useState(0)
  const [showMonthlyLimitEditor, setShowMonthlyLimitEditor] = useState(false)
  const [newMonthlyTransferUsed, setNewMonthlyTransferUsed] = useState("")

  const [monthlyLimitEditorOpen, setMonthlyLimitEditorOpen] = useState(false)
  const [newMonthlyLimit, setNewMonthlyLimit] = useState("")

  const { toast } = useToast()

  useEffect(() => {
    localStorage.setItem("showBalance", showBalance.toString())
  }, [showBalance])

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    localStorage.setItem("monthlyTransferUsed", monthlyTransferUsed.toString())
  }, [monthlyTransferUsed])

  useEffect(() => {
    localStorage.setItem("currentBalance", currentBalance.toString())
  }, [currentBalance])

  useEffect(() => {
    localStorage.setItem("selectedCurrency", selectedCurrency)
  }, [selectedCurrency])

  const frozenUntil = "September 19, 2026"
  const userName = "Eugénio Nangacovie"
  const accountNumber = "****7892"
  const monthlyLimit = 1000
  const availableTransfer = monthlyLimit - monthlyTransferUsed

  useEffect(() => {
    const loadingSteps = [
      { message: "Initializing SecureBank...", duration: 800 },
      { message: "Verifying security credentials...", duration: 1200 },
      { message: "Loading account data...", duration: 1000 },
      { message: "Synchronizing transactions...", duration: 900 },
      { message: "Finalizing dashboard...", duration: 600 },
    ]

    let currentStep = 0
    let currentProgress = 0

    const runLoadingStep = () => {
      if (currentStep < loadingSteps.length) {
        const step = loadingSteps[currentStep]
        setLoadingMessage(step.message)

        const progressIncrement = 100 / loadingSteps.length
        const targetProgress = (currentStep + 1) * progressIncrement

        const progressInterval = setInterval(() => {
          currentProgress += 2
          setLoadingProgress(Math.min(currentProgress, targetProgress))

          if (currentProgress >= targetProgress) {
            clearInterval(progressInterval)
            currentStep++

            setTimeout(() => {
              if (currentStep < loadingSteps.length) {
                runLoadingStep()
              } else {
                setLoadingProgress(100)
                setTimeout(() => {
                  setIsAppLoading(false)
                }, 500)
              }
            }, 200)
          }
        }, 50)
      }
    }

    const initialDelay = setTimeout(() => {
      runLoadingStep()
    }, 500)

    return () => {
      clearTimeout(initialDelay)
    }
  }, [])

  const businessTypeOptions = {
    increase: [
      "Dropshipping",
      "Digital Products",
      "Trade",
      "E-commerce",
      "Consulting",
      "Software Sales",
      "Affiliate Marketing",
      "Online Course",
      "Cryptocurrency",
      "Investment",
    ],
    decrease: [
      "Transfer to BAI Luis Zacarias",
      "Business Expense",
      "Investment Purchase",
      "Equipment Purchase",
      "Tax Payment",
      "Legal Fees",
      "Marketing Costs",
      "Operational Expenses",
    ],
  }

  const businessDescriptions = {
    Dropshipping: [
      "High-volume product sales - Electronics Q4",
      "Bulk order fulfillment - Home goods",
      "Premium product line revenue",
      "International shipping profits",
    ],
    "Digital Products": [
      "Software license bulk sales",
      "Premium template collection sales",
      "E-book series royalties",
      "SaaS subscription revenue spike",
    ],
    Trade: [
      "Successful commodity position close",
      "Forex trading profits - Major pairs",
      "Stock portfolio gains - Tech sector",
      "Options trading premium collection",
    ],
    "E-commerce": [
      "Marketplace sales surge - Holiday season",
      "Premium product line launch",
      "Cross-platform sales integration",
      "Customer retention program success",
    ],
    Consulting: [
      "Enterprise consulting contract",
      "Strategic advisory retainer",
      "Business transformation project",
      "Executive coaching program",
    ],
    "Software Sales": [
      "Enterprise license agreement",
      "Custom development milestone",
      "Software maintenance contract renewal",
      "API integration services",
    ],
    "Affiliate Marketing": [
      "High-converting campaign performance",
      "Premium affiliate partnership",
      "Influencer collaboration revenue",
      "Performance bonus achievement",
    ],
    "Online Course": [
      "Masterclass enrollment surge",
      "Certification program launch",
      "Corporate training contract",
      "Educational content licensing",
    ],
    Cryptocurrency: [
      "Strategic crypto position profits",
      "DeFi yield farming rewards",
      "NFT collection sales",
      "Mining operation returns",
    ],
    Investment: [
      "Portfolio dividend distribution",
      "Real estate investment returns",
      "Bond interest payments",
      "Capital gains realization",
    ],
    "Transfer to BAI Luis Zacarias": [
      "Monthly business transfer to BAI Luis Zacarias",
      "Partnership payment to BAI Luis Zacarias",
      "Investment transfer to BAI Luis Zacarias",
      "Business expense to BAI Luis Zacarias",
    ],
    "Business Expense": [
      "Office equipment purchase",
      "Software licensing fees",
      "Professional services payment",
      "Marketing campaign investment",
    ],
    "Investment Purchase": [
      "Stock portfolio expansion",
      "Real estate investment",
      "Cryptocurrency acquisition",
      "Bond purchase",
    ],
    "Equipment Purchase": [
      "Computer hardware upgrade",
      "Office furniture acquisition",
      "Professional equipment",
      "Technology infrastructure",
    ],
    "Tax Payment": [
      "Quarterly tax payment",
      "Annual tax settlement",
      "Business tax obligation",
      "Investment tax payment",
    ],
    "Legal Fees": [
      "Business legal consultation",
      "Contract review services",
      "Intellectual property filing",
      "Compliance legal fees",
    ],
    "Marketing Costs": [
      "Digital advertising campaign",
      "Brand development investment",
      "Social media marketing",
      "Content creation services",
    ],
    "Operational Expenses": [
      "Monthly operational costs",
      "Utility and service payments",
      "Insurance premium payment",
      "Maintenance and repairs",
    ],
  }

  const exchangeRates = {
    USD: 1,
    EUR: 0.85,
    GBP: 0.73,
    NAD: 18.25, // Namibian Dollar
    AOA: 825.5, // Angolan Kwanza
    ZAR: 18.75, // South African Rand
    BRL: 5.15, // Brazilian Real
    CAD: 1.35, // Canadian Dollar
    AUD: 1.52, // Australian Dollar
    JPY: 149.8, // Japanese Yen
  }

  const currencies = [
    { code: "USD", name: "US Dollar", symbol: "$" },
    { code: "EUR", name: "Euro", symbol: "€" },
    { code: "GBP", name: "British Pound", symbol: "£" },
    { code: "NAD", name: "Namibian Dollar", symbol: "N$" },
    { code: "AOA", name: "Angolan Kwanza", symbol: "Kz" },
    { code: "ZAR", name: "South African Rand", symbol: "R" },
    { code: "BRL", name: "Brazilian Real", symbol: "R$" },
    { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
    { code: "AUD", name: "Australian Dollar", symbol: "A$" },
    { code: "JPY", name: "Japanese Yen", symbol: "¥" },
  ]

  const formatCurrency = (amount: number, currencyCode: string = selectedCurrency) => {
    const currency = currencies.find((c) => c.code === currencyCode)
    const convertedAmount = amount * exchangeRates[currencyCode as keyof typeof exchangeRates]

    if (currencyCode === "JPY") {
      return `${currency?.symbol}${Math.round(convertedAmount).toLocaleString()}`
    }

    return `${currency?.symbol}${convertedAmount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`
  }

  const getConvertedBalance = () => {
    return currentBalance * exchangeRates[selectedCurrency as keyof typeof exchangeRates]
  }

  const handleLogout = () => {
    window.location.href = "/"
  }

  const handleBalanceClick = () => {
    setClickCount((prev) => prev + 1)
    if (clickCount >= 4) {
      // 5 clicks total (0-4)
      setBalanceEditorOpen(true)
      setClickCount(0)
    }
    // Reset click count after 3 seconds of inactivity
    setTimeout(() => setClickCount(0), 3000)
  }

  const handleBalanceModification = async () => {
    const amount = Number.parseFloat(balanceAmount)

    if (!amount || amount <= 0 || !selectedBusinessType) {
      return
    }

    setIsProcessingBalance(true)

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Generate transaction description
    const businessDescriptionList = businessDescriptions[selectedBusinessType as keyof typeof businessDescriptions]
    const randomDescription = businessDescriptionList[Math.floor(Math.random() * businessDescriptionList.length)]
    const finalDescription = customDescription || randomDescription

    // Create new transaction
    const newTransaction: Transaction = {
      id: `txn_${Date.now()}_balance_edit`,
      type: balanceAction === "increase" ? "receive" : "send",
      amount: amount,
      description: finalDescription,
      businessType: selectedBusinessType,
      date: new Date().toISOString(),
      status: "completed",
      recipient:
        balanceAction === "decrease" && selectedBusinessType === "Transfer to BAI Luis Zacarias"
          ? "BAI Luis Zacarias"
          : undefined,
    }

    // Update balance and transactions
    if (balanceAction === "increase") {
      setCurrentBalance((prev) => prev + amount)
    } else {
      setCurrentBalance((prev) => prev - amount)
    }

    setTransactions((prev) => [newTransaction, ...prev])

    setIsProcessingBalance(false)

    // Reset form
    setBalanceAmount("")
    setSelectedBusinessType("")
    setCustomDescription("")

    // Close dialog
    setTimeout(() => {
      setBalanceEditorOpen(false)
    }, 1000)
  }

  const handleMonthlyLimitClick = () => {
    setMonthlyLimitClicks((prev) => {
      const newCount = prev + 1
      if (newCount >= 5) {
        setMonthlyLimitEditorOpen(true)
        return 0
      }
      return newCount
    })
  }

  const handleMonthlyLimitUpdate = () => {
    const amount = Number.parseFloat(newMonthlyLimit)
    if (!amount || amount <= 0) return

    // Update monthly limit
    localStorage.setItem("monthlyLimit", amount.toString())

    // Reset form
    setNewMonthlyLimit("")
    setMonthlyLimitEditorOpen(false)

    toast({
      title: "Monthly Limit Updated",
      description: `Monthly transfer limit updated to ${formatCurrency(amount)}`,
    })

    // Force page refresh to update limit
    window.location.reload()
  }

  const handleMonthlyLimitReset = () => {
    setMonthlyTransferUsed(0)
    localStorage.setItem("monthlyTransferUsed", "0")
    setShowMonthlyLimitEditor(false)
    toast({
      title: "Monthly Limit Reset",
      description: "Your monthly transfer limit has been reset to $1,000.",
    })
  }

  const handleMonthlyLimitEdit = () => {
    const newUsed = Number.parseFloat(newMonthlyTransferUsed) || 0
    if (newUsed >= 0 && newUsed <= 1000) {
      setMonthlyTransferUsed(newUsed)
      localStorage.setItem("monthlyTransferUsed", newUsed.toString())
      setShowMonthlyLimitEditor(false)
      setNewMonthlyTransferUsed("")
      toast({
        title: "Monthly Usage Updated",
        description: `Monthly transfer usage set to ${formatCurrency(newUsed)}.`,
      })
    }
  }

  const handleTransferToBai = () => {
    if (availableTransfer <= 0) {
      toast({
        title: "Transfer Limit Reached",
        description: "You have reached your monthly transfer limit.",
        variant: "destructive",
      })
      return
    }
    setTransferDialogOpen(true)
  }

  const handleTransfer = async () => {
    const amount = Number.parseFloat(transferAmount)

    if (!amount || amount <= 0) {
      return
    }

    if (amount > availableTransfer) {
      return
    }

    setIsTransferring(true)

    // Simulate transfer processing
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Create new transaction
    const newTransaction: Transaction = {
      id: `txn_${Date.now()}_transfer`,
      type: "send",
      amount: amount,
      description: `Monthly transfer to BAI Luis Zacarias - ${transferMemo || "Regular monthly payment"}`,
      businessType: "Transfer",
      date: new Date().toISOString(),
      status: "processing",
      recipient: "BAI Luis Zacarias",
    }

    // Update transactions and monthly usage
    setTransactions((prev) => [newTransaction, ...prev])
    setMonthlyTransferUsed((prev) => prev + amount)

    setIsTransferring(false)
    setTransferSuccess(true)

    // Reset form
    setTransferAmount("")
    setTransferMemo("")

    // Close success dialog after 3 seconds
    setTimeout(() => {
      setTransferSuccess(false)
      setTransferDialogOpen(false)
    }, 3000)
  }

  const filteredTransactions = transactions
    .filter((transaction) => {
      if (selectedFilter === "all") return true
      if (selectedFilter === "income") return transaction.amount > 0
      if (selectedFilter === "expenses") return transaction.amount < 0
      return transaction.description.toLowerCase().includes(selectedFilter.toLowerCase())
    })
    .filter((transaction) => {
      if (!dateRange.from || !dateRange.to) return true
      const transactionDate = new Date(transaction.date)
      const fromDate = new Date(dateRange.from)
      const toDate = new Date(dateRange.to)
      return transactionDate >= fromDate && transactionDate <= toDate
    })

  const handleDownloadStatement = (month: string) => {
    // Simulate download
    const link = document.createElement("a")
    link.href = "#"
    link.download = `${month.replace(" ", "_")}_Statement.pdf`
    link.click()

    // Show success message
    alert(`Downloading ${month} statement...`)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "processing":
        return "bg-yellow-100 text-yellow-800"
      case "pending":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (isAppLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-8 max-w-md mx-auto px-6">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-foreground">SecureBank</h1>
          </div>

          <div className="space-y-4">
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>

            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
              <p className="text-muted-foreground">{loadingMessage}</p>
            </div>

            <p className="text-sm text-muted-foreground">{Math.round(loadingProgress)}% Complete</p>
          </div>

          <div className="text-xs text-muted-foreground space-y-1">
            <p>Secured by 256-bit SSL encryption</p>
            <p>FDIC Insured • Equal Housing Lender</p>
          </div>
        </div>
      </div>
    )
  }

  const handleSectionChange = (section: string) => {
    setCurrentSection(section)
    setSidebarOpen(false)
  }

  const renderSavingsSection = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Savings Accounts</h2>
        <Button onClick={() => setShowNewAccountDialog(true)}>Open New Account</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PiggyBank className="h-5 w-5" />
              High-Yield Savings
            </CardTitle>
            <CardDescription>2.45% APY</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">$45,230.18</div>
            <p className="text-sm text-muted-foreground mt-2">Interest earned this month: $87.42</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Emergency Fund
            </CardTitle>
            <CardDescription>Goal: $50,000</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$38,750.00</div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: "77.5%" }}></div>
            </div>
            <p className="text-sm text-muted-foreground mt-2">77.5% of goal reached</p>
          </CardContent>
        </Card>
      </div>

      <Dialog open={showNewAccountDialog} onOpenChange={setShowNewAccountDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Open New Savings Account</DialogTitle>
            <DialogDescription>Choose the type of savings account you'd like to open.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4">
              <Card className="cursor-pointer hover:bg-gray-50 p-4">
                <h3 className="font-semibold">Premium Savings</h3>
                <p className="text-sm text-muted-foreground">3.2% APY • $10,000 minimum</p>
              </Card>
              <Card className="cursor-pointer hover:bg-gray-50 p-4">
                <h3 className="font-semibold">Youth Savings</h3>
                <p className="text-sm text-muted-foreground">2.8% APY • No minimum</p>
              </Card>
              <Card className="cursor-pointer hover:bg-gray-50 p-4">
                <h3 className="font-semibold">Business Savings</h3>
                <p className="text-sm text-muted-foreground">2.1% APY • $25,000 minimum</p>
              </Card>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNewAccountDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setShowNewAccountDialog(false)
                alert("Account opening request submitted! You'll receive confirmation within 24 hours.")
              }}
            >
              Continue Application
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )

  const renderInvestmentsSection = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Investment Portfolio</h2>
        <Button onClick={() => setShowInvestmentDialog(true)}>Make Investment</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              Total Portfolio Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">$1,245,890.32</div>
            <p className="text-sm text-green-600 mt-1">+$23,450.18 (+1.92%) today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Asset Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Stocks</span>
                <span className="font-semibold">65%</span>
              </div>
              <div className="flex justify-between">
                <span>Bonds</span>
                <span className="font-semibold">25%</span>
              </div>
              <div className="flex justify-between">
                <span>Real Estate</span>
                <span className="font-semibold">10%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>1 Month</span>
                <span className="font-semibold text-green-600">+4.2%</span>
              </div>
              <div className="flex justify-between">
                <span>3 Months</span>
                <span className="font-semibold text-green-600">+12.8%</span>
              </div>
              <div className="flex justify-between">
                <span>1 Year</span>
                <span className="font-semibold text-green-600">+18.5%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={showInvestmentDialog} onOpenChange={setShowInvestmentDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Make New Investment</DialogTitle>
            <DialogDescription>Choose your investment option and amount.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Investment Type</Label>
              <select className="w-full p-2 border rounded-md">
                <option>S&P 500 Index Fund</option>
                <option>Technology ETF</option>
                <option>Bond Fund</option>
                <option>International Fund</option>
              </select>
            </div>
            <div>
              <Label>Investment Amount</Label>
              <Input type="number" placeholder="Enter amount" />
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Risk Notice:</strong> All investments carry risk. Past performance doesn't guarantee future
                results.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowInvestmentDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setShowInvestmentDialog(false)
                alert("Investment order placed! You'll receive confirmation shortly.")
              }}
            >
              Place Order
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )

  const renderStatementsSection = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Account Statements</h2>
        <Button onClick={() => alert("Downloading all statements... This may take a few minutes.")}>
          <Download className="h-4 w-4 mr-2" />
          Download All
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Available Statements</CardTitle>
          <CardDescription>Download your monthly and annual statements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { month: "December 2024", size: "2.3 MB" },
              { month: "November 2024", size: "2.1 MB" },
              { month: "October 2024", size: "2.4 MB" },
              { month: "September 2024", size: "2.2 MB" },
              { month: "August 2024", size: "2.5 MB" },
            ].map((statement, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-semibold">{statement.month} Statement</p>
                    <p className="text-sm text-muted-foreground">{statement.size}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => handleDownloadStatement(statement.month)}>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderSettingsSection = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Account Settings</h2>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input value={profileData.name} readOnly />
            </div>
            <div>
              <Label>Email</Label>
              <Input value={profileData.email} readOnly />
            </div>
            <div>
              <Label>Phone</Label>
              <Input value={profileData.phone} readOnly />
            </div>
            <Button onClick={() => setShowProfileDialog(true)}>Update Profile</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Security Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Two-Factor Authentication</span>
              <Badge variant="secondary">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>SMS Alerts</span>
              <Badge variant="secondary">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Email Notifications</span>
              <Badge variant="secondary">Enabled</Badge>
            </div>
            <Button variant="outline" onClick={() => setShowPasswordDialog(true)}>
              Change Password
            </Button>
          </CardContent>
        </Card>
      </div>

      <Dialog open={showProfileDialog} onOpenChange={setShowProfileDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Profile Information</DialogTitle>
            <DialogDescription>Update your personal information below.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input
                value={profileData.name}
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                value={profileData.email}
                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
              />
            </div>
            <div>
              <Label>Phone</Label>
              <Input
                value={profileData.phone}
                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowProfileDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setShowProfileDialog(false)
                alert("Profile updated successfully!")
              }}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>Enter your current password and choose a new one.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Current Password</Label>
              <Input type="password" placeholder="Enter current password" />
            </div>
            <div>
              <Label>New Password</Label>
              <Input type="password" placeholder="Enter new password" />
            </div>
            <div>
              <Label>Confirm New Password</Label>
              <Input type="password" placeholder="Confirm new password" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPasswordDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setShowPasswordDialog(false)
                alert("Password changed successfully!")
              }}
            >
              Change Password
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )

  const renderHelpSection = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Help & Support</h2>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Contact Us
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4" />
              <span>1-800-SECURE-BANK</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4" />
              <span>support@securebank.com</span>
            </div>
            <div className="flex items-center gap-3">
              <MessageCircle className="h-4 w-4" />
              <span>Live Chat Available 24/7</span>
            </div>
            <Button className="w-full" onClick={() => setShowChatDialog(true)}>
              Start Live Chat
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                q: "How do I reset my password?",
                a: "Click 'Forgot Password' on the login page or use the 'Change Password' option in Settings.",
              },
              {
                q: "What are the transfer limits?",
                a: "Daily limit: $10,000. Monthly limit to BAI Luis Zacarias: $1,000.",
              },
              {
                q: "How to enable 2FA?",
                a: "Go to Settings > Security Settings and follow the 2FA setup instructions.",
              },
              {
                q: "Account security tips",
                a: "Use strong passwords, enable 2FA, never share login details, and monitor your account regularly.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                onClick={() => setSelectedFAQ(selectedFAQ === faq.q ? null : faq.q)}
              >
                <p className="font-semibold">{faq.q}</p>
                {selectedFAQ === faq.q && <p className="text-sm text-muted-foreground mt-2">{faq.a}</p>}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Dialog open={showChatDialog} onOpenChange={setShowChatDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Live Chat Support</DialogTitle>
            <DialogDescription>Connect with our support team</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="h-64 border rounded-lg p-4 bg-gray-50">
              <div className="space-y-3">
                <div className="bg-blue-100 p-2 rounded-lg max-w-xs">
                  <p className="text-sm">Hello! How can I help you today?</p>
                  <p className="text-xs text-gray-500 mt-1">Support Agent - 2:34 PM</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Input placeholder="Type your message..." />
              <Button>Send</Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowChatDialog(false)}>
              End Chat
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      <div className="md:pl-64 flex flex-col">
        <header className="flex items-center justify-between py-4 px-6 border-b">
          <div className="md:hidden">
            <Button variant="ghost" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <Search className="h-5 w-5 text-muted-foreground" />
            <Input type="search" placeholder="Search..." className="max-w-xs" />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Bell className="h-5 w-5" />
                <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500 border border-background" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <div className="flex items-center justify-between">
                  <span>New Transaction</span>
                  <span className="text-xs text-muted-foreground">5 min ago</span>
                </div>
                <p className="text-sm text-muted-foreground">You received $250 from John Doe</p>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <div className="flex items-center justify-between">
                  <span>Account Alert</span>
                  <span className="text-xs text-muted-foreground">3 hours ago</span>
                </div>
                <p className="text-sm text-muted-foreground">Unusual activity detected on your account</p>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View All Notifications</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <div className="flex-1 p-6">
          <div className="grid gap-6">
            <aside
              className={`fixed inset-y-0 left-0 z-50 w-64 bg-background border-r flex flex-col md:block ${sidebarOpen ? "block" : "hidden"}`}
            >
              <div className="flex items-center justify-between py-4 px-6 border-b">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Shield className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <h1 className="text-xl font-serif font-bold text-foreground">SecureBank</h1>
                </div>
                <Button variant="ghost" onClick={() => setSidebarOpen(false)} className="md:hidden">
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <nav className="flex-1 py-6">
                <ul className="space-y-1">
                  <li>
                    <Button
                      variant="ghost"
                      className={`w-full justify-start gap-2 ${currentSection === "overview" ? "text-primary" : ""}`}
                      onClick={() => handleSectionChange("overview")}
                    >
                      <Home className="h-4 w-4" />
                      Overview
                    </Button>
                  </li>
                  <li>
                    <Button
                      variant="ghost"
                      className={`w-full justify-start gap-2 ${currentSection === "savings" ? "text-primary" : ""}`}
                      onClick={() => handleSectionChange("savings")}
                    >
                      <PiggyBank className="h-4 w-4" />
                      Savings
                    </Button>
                  </li>
                  <li>
                    <Button
                      variant="ghost"
                      className={`w-full justify-start gap-2 ${currentSection === "investments" ? "text-primary" : ""}`}
                      onClick={() => handleSectionChange("investments")}
                    >
                      <TrendingUp className="h-4 w-4" />
                      Investments
                    </Button>
                  </li>
                  <li>
                    <Button
                      variant="ghost"
                      className={`w-full justify-start gap-2 ${currentSection === "statements" ? "text-primary" : ""}`}
                      onClick={() => handleSectionChange("statements")}
                    >
                      <FileText className="h-4 w-4" />
                      Statements
                    </Button>
                  </li>
                  <li>
                    <Button
                      variant="ghost"
                      className={`w-full justify-start gap-2 ${currentSection === "settings" ? "text-primary" : ""}`}
                      onClick={() => handleSectionChange("settings")}
                    >
                      <Settings className="h-4 w-4" />
                      Settings
                    </Button>
                  </li>
                  <li>
                    <Button
                      variant="ghost"
                      className={`w-full justify-start gap-2 ${currentSection === "help" ? "text-primary" : ""}`}
                      onClick={() => handleSectionChange("help")}
                    >
                      <HelpCircle className="h-4 w-4" />
                      Help & Support
                    </Button>
                  </li>
                </ul>
              </nav>

              <div className="py-4 px-6 border-t">
                <Button variant="outline" className="w-full bg-transparent" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            </aside>

            {currentSection === "overview" && (
              <>
                <Tabs defaultValue="overview" className="space-y-4">
                  <TabsList>
                    <TabsTrigger value="overview" onClick={() => setActiveTab("overview")}>
                      Overview
                    </TabsTrigger>
                    <TabsTrigger value="transactions" onClick={() => setActiveTab("transactions")}>
                      Transactions
                    </TabsTrigger>
                    <TabsTrigger value="analytics" onClick={() => setActiveTab("analytics")}>
                      Analytics
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="overview" className="space-y-8">
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Account Balance</CardTitle>
                          <CardDescription>Current balance across all accounts</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="text-3xl font-bold" onClick={handleBalanceClick}>
                            {showBalance ? formatCurrency(currentBalance) : "••••••••"}
                            <Button
                              variant="link"
                              size="icon"
                              onClick={(e) => {
                                e.stopPropagation()
                                setShowBalance((prev) => !prev)
                              }}
                            >
                              {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {userName} • {accountNumber}
                          </p>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Monthly Transfer Limit</CardTitle>
                          <CardDescription>Funds available for transfer to BAI Luis Zacarias</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div
                              className="cursor-pointer relative group"
                              onClick={handleMonthlyLimitClick}
                              title={
                                monthlyLimitClicks > 0
                                  ? `Click ${5 - monthlyLimitClicks} more times to access limit editor`
                                  : "Click 5 times to access limit editor"
                              }
                            >
                              <div className="text-2xl font-bold text-blue-600">
                                {formatCurrency(availableTransfer)}
                              </div>
                              <p className="text-sm text-muted-foreground">Limit: {formatCurrency(monthlyLimit)}</p>

                              {/* Progress Chart */}
                              <div className="mt-3">
                                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                                  <span>Used: {formatCurrency(monthlyTransferUsed)}</span>
                                  <span>Available: {formatCurrency(availableTransfer)}</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${(monthlyTransferUsed / monthlyLimit) * 100}%` }}
                                  ></div>
                                </div>
                                <div className="text-center text-xs text-muted-foreground mt-1">
                                  {((monthlyTransferUsed / monthlyLimit) * 100).toFixed(1)}% used
                                </div>
                              </div>
                            </div>

                            <Button onClick={handleTransferToBai} disabled={availableTransfer <= 0} className="w-full">
                              <Send className="mr-2 h-4 w-4" />
                              Send to BAI Luis Zacarias
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Currency</CardTitle>
                          <CardDescription>Select display currency</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                            <SelectTrigger className="w-[180px]">
                              <SelectValue placeholder="Select currency" />
                            </SelectTrigger>
                            <SelectContent>
                              {currencies.map((currency) => (
                                <SelectItem key={currency.code} value={currency.code}>
                                  {currency.name} ({currency.symbol})
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Account Status</CardTitle>
                          <CardDescription>Details about your account</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span>Frozen Until</span>
                            <span className="font-semibold">{frozenUntil}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Security Level</span>
                            <Badge variant="secondary">High</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle>Balance History</CardTitle>
                        <CardDescription>Your account balance over the last 30 days</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <BarChart3 className="h-6 w-6" />
                        <p className="text-sm text-muted-foreground mt-2">
                          {/* Balance history chart will go here */}
                          Balance trend: +7.8%
                        </p>
                      </CardContent>
                    </Card>

                    <Dialog open={balanceEditorOpen} onOpenChange={setBalanceEditorOpen}>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Modify Balance</DialogTitle>
                          <DialogDescription>
                            Adjust your account balance for corrections or adjustments.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="balanceAction" className="text-right">
                              Action
                            </Label>
                            <Select
                              onValueChange={(value) => setBalanceAction(value as "increase" | "decrease")}
                              defaultValue={balanceAction}
                            >
                              <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Select action" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="increase">Increase</SelectItem>
                                <SelectItem value="decrease">Decrease</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="balanceAmount" className="text-right">
                              Amount
                            </Label>
                            <Input
                              type="number"
                              id="balanceAmount"
                              value={balanceAmount}
                              onChange={(e) => setBalanceAmount(e.target.value)}
                              className="col-span-3"
                            />
                          </div>
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="businessType" className="text-right">
                              Business Type
                            </Label>
                            <Select onValueChange={setSelectedBusinessType}>
                              <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Select business type" />
                              </SelectTrigger>
                              <SelectContent>
                                {(balanceAction === "increase"
                                  ? businessTypeOptions.increase
                                  : businessTypeOptions.decrease
                                ).map((type) => (
                                  <SelectItem key={type} value={type}>
                                    {type}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="customDescription" className="text-right">
                              Description
                            </Label>
                            <Textarea
                              id="customDescription"
                              value={customDescription}
                              onChange={(e) => setCustomDescription(e.target.value)}
                              placeholder="Enter custom description (optional)"
                              className="col-span-3"
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button type="button" variant="secondary" onClick={() => setBalanceEditorOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="button" onClick={handleBalanceModification} disabled={isProcessingBalance}>
                            {isProcessingBalance ? (
                              <>
                                Processing...
                                <div className="ml-2 w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                              </>
                            ) : (
                              <>
                                {balanceAction === "increase" ? "Increase" : "Decrease"} Balance
                                <Send className="ml-2 h-4 w-4" />
                              </>
                            )}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </TabsContent>

                  <TabsContent value="transactions" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Recent Transactions</CardTitle>
                        <CardDescription>Your latest transactions and activity</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <Label htmlFor="transactionFilter">Filter by:</Label>
                            <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                              <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="All Transactions" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">All Transactions</SelectItem>
                                <SelectItem value="income">Income</SelectItem>
                                <SelectItem value="expenses">Expenses</SelectItem>
                                <SelectItem value="transfer">Transfers</SelectItem>
                                <SelectItem value="investment">Investments</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" onClick={() => setShowDatePicker(!showDatePicker)}>
                              <Calendar className="h-4 w-4 mr-2" />
                              {dateRange.from
                                ? `${new Date(dateRange.from).toLocaleDateString()} - ${new Date(dateRange.to).toLocaleDateString()}`
                                : "Select Date Range"}
                            </Button>
                            {showDatePicker && (
                              <div className="absolute top-20 right-4 md:right-auto z-50 bg-background border rounded-md shadow-md p-4">
                                <div className="flex items-center gap-2 mb-2">
                                  <Label htmlFor="fromDate">From:</Label>
                                  <Input
                                    type="date"
                                    id="fromDate"
                                    value={dateRange.from}
                                    onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                                  />
                                </div>
                                <div className="flex items-center gap-2">
                                  <Label htmlFor="toDate">To:</Label>
                                  <Input
                                    type="date"
                                    id="toDate"
                                    value={dateRange.to}
                                    onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                                  />
                                </div>
                                <div className="flex justify-end mt-3">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                      setDateRange({ from: "", to: "" })
                                      setShowDatePicker(false)
                                    }}
                                  >
                                    Reset
                                  </Button>
                                  <Button size="sm" onClick={() => setShowDatePicker(false)}>
                                    Apply
                                  </Button>
                                </div>
                              </div>
                            )}
                            <Button variant="outline" size="sm">
                              <Filter className="h-4 w-4 mr-2" />
                              Filters
                            </Button>
                          </div>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                              <tr>
                                <th className="px-6 py-3 bg-gray-50 text-left text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                                  Description
                                </th>
                                <th className="px-6 py-3 bg-gray-50 text-left text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                                  Date
                                </th>
                                <th className="px-6 py-3 bg-gray-50 text-left text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                                  Amount
                                </th>
                                <th className="px-6 py-3 bg-gray-50 text-left text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                                  Status
                                </th>
                              </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                              {filteredTransactions
                                .slice(0, showAllTransactions ? filteredTransactions.length : 5)
                                .map((transaction) => (
                                  <tr key={transaction.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                      <div className="text-sm text-gray-900">{transaction.description}</div>
                                      <div className="text-sm text-gray-500">{transaction.businessType}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                      <div className="text-sm text-gray-900">
                                        {new Date(transaction.date).toLocaleDateString()}
                                      </div>
                                      <div className="text-sm text-gray-500">
                                        {new Date(transaction.date).toLocaleTimeString()}
                                      </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                      <div
                                        className={`text-sm ${transaction.type === "send" ? "text-red-600" : "text-green-600"}`}
                                      >
                                        {transaction.type === "send" ? "-" : "+"}
                                        {formatCurrency(transaction.amount)}
                                      </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                      <Badge className={getStatusColor(transaction.status)}>{transaction.status}</Badge>
                                    </td>
                                  </tr>
                                ))}
                            </tbody>
                          </table>
                        </div>

                        {filteredTransactions.length > 5 && (
                          <Button variant="link" onClick={() => setShowAllTransactions(!showAllTransactions)}>
                            {showAllTransactions ? "Show Less" : "Show All"}
                          </Button>
                        )}
                      </CardContent>
                    </Card>

                    <Dialog open={transferDialogOpen} onOpenChange={setTransferDialogOpen}>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Make a Transfer</DialogTitle>
                          <DialogDescription>
                            Transfer funds to BAI Luis Zacarias. Available: {formatCurrency(availableTransfer)}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="transferAmount" className="text-right">
                              Amount
                            </Label>
                            <Input
                              type="number"
                              id="transferAmount"
                              value={transferAmount}
                              onChange={(e) => setTransferAmount(e.target.value)}
                              className="col-span-3"
                            />
                          </div>
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="transferMemo" className="text-right">
                              Memo
                            </Label>
                            <Textarea
                              id="transferMemo"
                              value={transferMemo}
                              onChange={(e) => setTransferMemo(e.target.value)}
                              placeholder="Enter memo (optional)"
                              className="col-span-3"
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button type="button" variant="secondary" onClick={() => setTransferDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="button" onClick={handleTransfer} disabled={isTransferring}>
                            {isTransferring ? (
                              <>
                                Transferring...
                                <div className="ml-2 w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                              </>
                            ) : (
                              <>
                                Transfer Funds
                                <Send className="ml-2 h-4 w-4" />
                              </>
                            )}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    <Dialog open={transferSuccess} onOpenChange={setTransferSuccess}>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Transfer Successful</DialogTitle>
                          <DialogDescription>Your transfer has been successfully processed.</DialogDescription>
                        </DialogHeader>
                        <div className="flex items-center justify-center py-4">
                          <CheckCircle className="h-12 w-12 text-green-500" />
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TabsContent>

                  <TabsContent value="analytics">
                    <Card>
                      <CardHeader>
                        <CardTitle>Spending Analytics</CardTitle>
                        <CardDescription>Visualize your spending patterns</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <BarChart3 className="h-6 w-6" />
                        <p className="text-sm text-muted-foreground mt-2">Spending trend: -3.2%</p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </>
            )}

            {currentSection === "savings" && renderSavingsSection()}
            {currentSection === "investments" && renderInvestmentsSection()}
            {currentSection === "statements" && renderStatementsSection()}
            {currentSection === "settings" && renderSettingsSection()}
            {currentSection === "help" && renderHelpSection()}
          </div>
        </div>
      </div>

      <Dialog open={monthlyLimitEditorOpen} onOpenChange={setMonthlyLimitEditorOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Monthly Limit Editor</DialogTitle>
            <DialogDescription>Manage your monthly transfer limit and usage</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900">Current Status</h4>
                <p className="text-sm text-blue-700">
                  Limit: {formatCurrency(monthlyLimit)} | Used: {formatCurrency(monthlyTransferUsed)} | Available:{" "}
                  {formatCurrency(availableTransfer)}
                </p>
                <div className="mt-2 w-full bg-blue-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(monthlyTransferUsed / monthlyLimit) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="newMonthlyLimit" className="text-right">
                  New Limit
                </Label>
                <Input
                  type="number"
                  id="newMonthlyLimit"
                  value={newMonthlyLimit}
                  onChange={(e) => setNewMonthlyLimit(e.target.value)}
                  placeholder="Enter new limit"
                  className="col-span-3"
                />
              </div>
            </div>
          </div>
          <DialogFooter className="flex gap-2">
            <Button type="button" variant="outline" onClick={handleMonthlyLimitReset}>
              Reset Usage
            </Button>
            <Button type="button" variant="secondary" onClick={() => setMonthlyLimitEditorOpen(false)}>
              Cancel
            </Button>
            <Button type="button" onClick={handleMonthlyLimitUpdate}>
              Update Limit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
