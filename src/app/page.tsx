
"use client"

import Image from "next/image"
import Link from "next/link"
import { BeaconLogo } from "@/components/beacon-logo"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { CalendarDays, MapPin, Tv, Radio, BookOpen, Facebook, Twitter, Instagram, Bird, Milestone, Briefcase, HeartHandshake, Clapperboard, Users, GalleryVertical, Music, MicVocal, HandCoins } from "lucide-react"

export default function Home() {
  const events = [
    {
      title: "Annual Faith Conference",
      description: "A weekend of spiritual growth and fellowship.",
      date: "October 12-14, 2024",
      location: "Grand Assembly Hall, Downtown",
      details: "Join us for our Annual Faith Conference, a cornerstone event designed to deepen your spiritual journey. This three-day conference will feature renowned speakers, worship sessions, and breakout groups focusing on faith in the modern world. It's a time for reflection, learning, and connection with fellow believers. All are welcome to experience this blessed gathering."
    },
    {
      title: "Community Food Drive",
      description: "Join us in supporting local families in need.",
      date: "November 5, 2024",
      location: "City Park Pavilion",
      details: "Our annual Community Food Drive is a vital part of our mission to serve. We partner with local shelters and charities to provide essential food items to families in our community. Volunteers are needed for sorting and distribution. Your contribution, big or small, can make a significant difference in the lives of many."
    },
    {
      title: "'Hope in Harmony' Gospel Concert",
      description: "An uplifting evening of music and praise.",
      date: "December 18, 2024",
      location: "The Grand Theatre",
      details: "Experience the power of praise at our 'Hope in Harmony' Gospel Concert. This special evening will feature performances by celebrated gospel choirs and artists, filling The Grand Theatre with sounds of joy and worship. It is a night to celebrate our faith through music and to come together as a community in joyful praise. Tickets are available now."
    },
  ]

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center px-4 md:px-6">
          <Link href="#" className="flex items-center gap-2 font-semibold" prefetch={false}>
            <BeaconLogo className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl tracking-wide">Beacon Light Events</span>
          </Link>
          <nav className="ml-auto flex items-center gap-4 sm:gap-6">
            <Menubar className="border-none bg-transparent">
              <MenubarMenu>
                <MenubarTrigger className="font-medium">About Us</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>
                    <Link href="#leader" className="flex items-center w-full">
                      <HeartHandshake className="mr-2 h-4 w-4" />
                      <span>Our Leader</span>
                    </Link>
                  </MenubarItem>
                  <MenubarItem>
                    <Link href="#story" className="flex items-center w-full">
                      <Milestone className="mr-2 h-4 w-4" />
                      <span>Our Story</span>
                    </Link>
                  </MenubarItem>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger className="font-medium">
                  <Link href="#ministries">Ministries</Link>
                </MenubarTrigger>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger className="font-medium">
                  <Link href="#media">Media</Link>
                </MenubarTrigger>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger className="font-medium">
                  <Link href="#events">Events</Link>
                </MenubarTrigger>
              </MenubarMenu>
              <MenubarMenu>
                 <MenubarTrigger className="font-medium">
                  <Link href="#gallery">Gallery</Link>
                </MenubarTrigger>
              </MenubarMenu>
              <MenubarMenu>
                 <MenubarTrigger className="font-medium">
                  <Link href="#resources">Resources</Link>
                </MenubarTrigger>
              </MenubarMenu>
            </Menubar>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section id="mission" className="relative w-full py-20 md:py-32 lg:py-40 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <Bird className="mx-auto h-16 w-16 mb-6 text-accent" />
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-white">
              Our Mission
            </h1>
            <p className="mx-auto max-w-[700px] text-primary-foreground/80 md:text-xl mt-6 font-body">
              To spread a message of hope, faith, and love, illuminating paths and hearts through community, service, and spiritual guidance.
            </p>
          </div>
        </section>

        <section id="leader" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
              <Image src="https://placehold.co/600x600.png" width="600" height="600" alt="Ministry Leader" className="mx-auto aspect-square overflow-hidden rounded-xl object-cover shadow-lg" data-ai-hint="portrait person" />
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">Meet Our Leader</h2>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                    With a heart for service and a vision for a brighter world, our leader has dedicated their life to the ministry. Their journey is one of unwavering faith, compassion, and a commitment to uplifting every soul they encounter.
                  </p>
                </div>
                <blockquote className="mt-4 border-l-4 border-accent pl-4 italic text-muted-foreground font-body">
                  "Our purpose is to be a beacon of light in the darkness, guiding others to a path of peace and fulfillment."
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        <section id="story" className="w-full py-12 md:py-24 lg:py-32 bg-card border-t border-b">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Milestone className="mx-auto h-12 w-12 text-primary" />
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">Our Ministry's Journey</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                  From humble beginnings in a small community hall, our ministry has grown into a global family, touching lives across continents. We've celebrated countless milestones, from local charity drives to international mission trips, always guided by our core values of love, service, and community. Each step has been a testament to the power of faith and collective action.
                </p>
              </div>
            </div>
            <div className="mx-auto mt-12 grid max-w-5xl items-center gap-6 lg:grid-cols-2 lg:gap-12">
              <Image src="https://placehold.co/800x600.png" width="800" height="600" alt="Ministry Event" className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center shadow-lg" data-ai-hint="community gathering" />
              <Image src="https://placehold.co/800x600.png" width="800" height="600" alt="Ministry Outreach" className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center shadow-lg" data-ai-hint="volunteer work" />
            </div>
          </div>
        </section>

        <section id="ministries" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Briefcase className="mx-auto h-12 w-12 text-primary" />
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">Our Ministries</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                  Serving our community is at the heart of what we do.
                </p>
              </div>
              <div className="mx-auto mt-12 grid gap-8 sm:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Users className="h-6 w-6 text-primary" />Youth Group</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-body text-muted-foreground">Empowering the next generation with faith and fellowship.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><HeartHandshake className="h-6 w-6 text-primary" />Local Outreach</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-body text-muted-foreground">Making a difference in our community through service and love.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>


        <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <CalendarDays className="mx-auto h-12 w-12 text-primary" />
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">Upcoming Events</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                  Join us for our upcoming events. We look forward to welcoming you.
                </p>
              </div>
            </div>
            <div className="mx-auto mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <Card key={event.title} className="flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="font-headline">{event.title}</CardTitle>
                    <CardDescription className="font-body">{event.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-grow space-y-2 font-body">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CalendarDays className="h-4 w-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="mt-auto pt-4">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Learn More</Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>{event.title}</DialogTitle>
                            <DialogDescription>
                              {event.details}
                            </DialogDescription>
                          </DialogHeader>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="media" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container text-center px-4 md:px-6">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">Media & Outreach</h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl mt-4 font-body">
              Find our message on various platforms and connect with us on social media.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-8 max-w-md mx-auto">
              <Link href="/tv" className="flex flex-col items-center gap-2 transition-transform duration-300 ease-in-out hover:scale-110" prefetch={false}>
                <Tv className="h-10 w-10 text-primary" />
                <span className="text-sm font-medium font-body">TV Broadcast</span>
              </Link>
              <Link href="/radio" className="flex flex-col items-center gap-2 transition-transform duration-300 ease-in-out hover:scale-110" prefetch={false}>
                <Radio className="h-10 w-10 text-primary" />
                <span className="text-sm font-medium font-body">Radio Show</span>
              </Link>
              <Link href="/magazine" className="flex flex-col items-center gap-2 transition-transform duration-300 ease-in-out hover:scale-110" prefetch={false}>
                <BookOpen className="h-10 w-10 text-primary" />
                <span className="text-sm font-medium font-body">Magazine</span>
              </Link>
            </div>
            <div className="mt-10 flex justify-center space-x-6">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" prefetch={false}><Facebook className="h-7 w-7" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" prefetch={false}><Twitter className="h-7 w-7" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" prefetch={false}><Instagram className="h-7 w-7" /></Link>
            </div>
          </div>
        </section>

        <section id="gallery" className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container text-center px-4 md:px-6">
             <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <GalleryVertical className="mx-auto h-12 w-12 text-primary" />
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">Gallery</h2>
                 <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                  A glimpse into our community and events.
                </p>
              </div>
            </div>
            <div className="mx-auto mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
                <Image src="https://placehold.co/600x400.png" width={600} height={400} alt="Gallery Image 1" className="rounded-lg shadow-md" data-ai-hint="people smiling" />
                <Image src="https://placehold.co/600x400.png" width={600} height={400} alt="Gallery Image 2" className="rounded-lg shadow-md" data-ai-hint="community event" />
                <Image src="https://placehold.co/600x400.png" width={600} height={400} alt="Gallery Image 3" className="rounded-lg shadow-md" data-ai-hint="worship service" />
                <Image src="https://placehold.co/600x400.png" width={600} height={400} alt="Gallery Image 4" className="rounded-lg shadow-md" data-ai-hint="volunteers working" />
                <Image src="https://placehold.co/600x400.png" width={600} height={400} alt="Gallery Image 5" className="rounded-lg shadow-md" data-ai-hint="children playing" />
                <Image src="https://placehold.co/600x400.png" width={600} height={400} alt="Gallery Image 6" className="rounded-lg shadow-md" data-ai-hint="group photo" />
            </div>
          </div>
        </section>

        <section id="resources" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                  <BookOpen className="mx-auto h-12 w-12 text-primary" />
                  <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">Resources</h2>
                   <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                    Faith-building materials and ways to connect.
                  </p>
                </div>
              </div>
              <div className="mx-auto mt-12 grid gap-8 sm:grid-cols-3">
                  <Card>
                      <CardHeader>
                          <CardTitle className="font-headline flex items-center gap-2"><Music className="h-6 w-6 text-primary" />Songs</CardTitle>
                      </CardHeader>
                      <CardContent>
                          <p className="font-body text-muted-foreground">Listen to uplifting worship songs and hymns.</p>
                      </CardContent>
                  </Card>
                  <Card>
                      <CardHeader>
                          <CardTitle className="font-headline flex items-center gap-2"><MicVocal className="h-6 w-6 text-primary" />Prayer Requests</CardTitle>
                      </CardHeader>
                      <CardContent>
                          <p className="font-body text-muted-foreground">Submit your prayer requests to our dedicated team.</p>
                      </CardContent>
                  </Card>
                   <Card>
                      <CardHeader>
                          <CardTitle className="font-headline flex items-center gap-2"><HandCoins className="h-6 w-6 text-primary" />Offerings</CardTitle>
                      </CardHeader>
                      <CardContent>
                          <p className="font-body text-muted-foreground">Support our ministry and its outreach programs.</p>
                      </CardContent>
                  </Card>
              </div>
          </div>
        </section>

      </main>

      <footer className="bg-primary text-primary-foreground py-6">
        <div className="container flex flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <BeaconLogo className="h-6 w-6" />
            <p className="text-sm font-semibold font-headline tracking-wide">Beacon Light Events</p>
          </div>
          <p className="text-sm text-primary-foreground/70 font-body">
            © {new Date().getFullYear()} Beacon Light Events. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-primary-foreground/70 hover:text-white transition-colors" prefetch={false}><Facebook className="h-5 w-5" /></Link>
            <Link href="#" className="text-primary-foreground/70 hover:text-white transition-colors" prefetch={false}><Twitter className="h-5 w-5" /></Link>
            <Link href="#" className="text-primary-foreground/70 hover:text-white transition-colors" prefetch={false}><Instagram className="h-5 w-5" /></Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
