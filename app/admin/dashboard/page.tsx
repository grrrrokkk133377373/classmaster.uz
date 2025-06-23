"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useToast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Cookies from 'js-cookie'
import { LogOut, Trash2, Users, FileText, Clock, Download } from "lucide-react"
import Image from "next/image"
import * as XLSX from 'xlsx'

interface Application {
  id: string
  name: string
  phone: string
  createdAt: string
  status: 'pending' | 'contacted' | 'rejected'
}

export default function AdminDashboard() {
  const { toast } = useToast()
  const router = useRouter()
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)

  const fetchApplications = async () => {
    try {
      const token = Cookies.get('admin_token')
      if (!token) {
        router.push('/admin')
        return
      }

      const response = await fetch('https://backend.classmaster.uz/ariza-olish', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        if (response.status === 401) {
          Cookies.remove('admin_token')
          localStorage.removeItem('admin_token')
          router.push('/admin')
          return
        }
        throw new Error('Arizalarni olishda xatolik')
      }

      const data = await response.json()
      setApplications(data.ariza)
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Xatolik!",
        description: error instanceof Error ? error.message : "Arizalarni olishda xatolik yuz berdi",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const token = Cookies.get('admin_token')
      if (!token) {
        router.push('/admin')
        return
      }

      const response = await fetch(`https://backend.classmaster.uz/ariza-ochirish/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        if (response.status === 401) {
          Cookies.remove('admin_token')
          localStorage.removeItem('admin_token')
          router.push('/admin')
          return
        }
        throw new Error('Arizani o\'chirishda xatolik')
      }

      toast({
        title: "Muvaffaqiyatli o'chirildi",
        description: "Ariza o'chirildi",
      })

      // Refresh applications
      fetchApplications()
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Xatolik!",
        description: error instanceof Error ? error.message : "Arizani o'chirishda xatolik yuz berdi",
      })
    }
  }

  const handleLogout = () => {
    Cookies.remove('admin_token')
    localStorage.removeItem('admin_token')
    router.push('/admin')
  }

  useEffect(() => {
    const token = Cookies.get('admin_token');
    if (!token) {
      router.push('/admin');
      return;
    }

    const fetchApps = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://backend.classmaster.uz/ariza-olish', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        if (!response.ok) {
          if (response.status === 401) handleLogout();
          throw new Error('Failed to fetch applications');
        }
        const data = await response.json();
        setApplications(data.ariza.sort((a: Application, b: Application) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Xatolik!",
          description: "Arizalarni yuklashda xatolik yuz berdi",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchApps();
  }, [router, toast]);

  const handleDownload = () => {
    const worksheetData = applications.map(app => ({
      'ID': app.id,
      'Ism': app.name,
      'Telefon': app.phone,
      'Sana': new Date(app.createdAt).toLocaleString('uz-UZ'),
      'Holat': app.status
    }));
    
    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Arizalar");
    
    // Set column widths
    worksheet['!cols'] = [
      { wch: 5 }, // ID
      { wch: 30 }, // Ism
      { wch: 20 }, // Telefon
      { wch: 25 }, // Sana
      { wch: 15 }, // Holat
    ];

    XLSX.writeFile(workbook, "ClassMaster_Arizalar.xlsx");
  }

  const getNewApplicationsCount = () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return applications.filter(app => new Date(app.createdAt) > yesterday).length;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="loader"></div>
        <style jsx>{`
          .loader {
            border: 5px solid #f3f3f3;
            border-radius: 50%;
            border-top: 5px solid #3498db;
            width: 50px;
            height: 50px;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800">
      <aside className="w-64 bg-white p-6 shadow-md flex flex-col">
        <div className="flex items-center mb-10">
          <Image src="/logo.png" alt="ClassMaster Logo" width={40} height={40} />
          <h1 className="text-xl font-bold ml-3">ClassMaster</h1>
        </div>
        <nav className="flex-1">
          <a href="#" className="flex items-center p-3 bg-blue-100 text-blue-600 rounded-lg font-semibold">
            <FileText className="h-5 w-5 mr-3" />
            Arizalar
          </a>
        </nav>
        <Button variant="ghost" onClick={handleLogout} className="w-full justify-start p-3">
          <LogOut className="h-5 w-5 mr-3" />
          Chiqish
        </Button>
      </aside>

      <main className="flex-1 p-10">
        <header className="flex justify-between items-start mb-10">
          <div>
            <h2 className="text-3xl font-bold">Admin Panel</h2>
            <p className="text-gray-500 mt-1">Barcha arizalarni shu yerdan boshqaring</p>
          </div>
          <Button onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" />
            Yuklab olish (Excel)
          </Button>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Jami Arizalar</CardTitle>
              <Users className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{applications.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Yangi (24 soat)</CardTitle>
              <Clock className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{getNewApplicationsCount()}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ism</TableHead>
                  <TableHead>Telefon</TableHead>
                  <TableHead>Sana</TableHead>
                  <TableHead className="text-right">Amallar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.length > 0 ? applications.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="font-medium">{app.name}</TableCell>
                    <TableCell>{app.phone}</TableCell>
                    <TableCell>{new Date(app.createdAt).toLocaleString('uz-UZ')}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(app.id)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center h-24">Arizalar mavjud emas</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  )
} 