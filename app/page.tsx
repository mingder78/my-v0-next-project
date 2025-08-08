import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Building Your Application
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Total Revenue</CardTitle>
                <CardDescription>
                  Your total revenue for this month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$45,231.89</div>
                <p className="text-xs text-muted-foreground">
                  +20.1% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Subscriptions</CardTitle>
                <CardDescription>
                  Your total subscriptions for this month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+2350</div>
                <p className="text-xs text-muted-foreground">
                  +180.1% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Sales</CardTitle>
                <CardDescription>
                  Your total sales for this month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+12,234</div>
                <p className="text-xs text-muted-foreground">
                  +19% from last month
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min p-8">
            <div className="mx-auto max-w-3xl">
              <h1 className="text-3xl font-bold tracking-tight mb-6">Welcome to your Dashboard</h1>
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-3">Getting Started</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    This is a responsive sidebar layout built with the new shadcn sidebar components. 
                    The sidebar automatically collapses to icons on smaller screens and can be toggled 
                    using the hamburger menu in the header.
                  </p>
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-3">Features</h2>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Fully responsive design that works on all screen sizes</li>
                    <li>Collapsible sidebar with icon-only mode</li>
                    <li>Smooth animations and transitions</li>
                    <li>Accessible navigation with proper ARIA labels</li>
                    <li>Breadcrumb navigation in the header</li>
                    <li>Clean and modern design system</li>
                  </ul>
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-3">Customization</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    The sidebar is fully customizable. You can modify the navigation items, 
                    add new sections, change the styling, and integrate it with your routing system. 
                    The component is built with shadcn/ui components for consistency and theming support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
