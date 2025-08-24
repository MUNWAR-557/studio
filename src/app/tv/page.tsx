
import { Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function TVPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Tv className="mx-auto h-12 w-12 text-primary" />
                <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
                  TV Broadcast
                </h1>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                  Watch our weekly TV broadcast to get your dose of inspiration and guidance. We share powerful messages of hope and faith to uplift your spirit.
                </p>
              </div>
            </div>
            <div className="mx-auto mt-12 max-w-3xl text-center">
                <p className="text-lg font-body text-muted-foreground">
                    Our broadcast airs every Sunday at 10 AM on Channel 5. You can also watch past episodes on our YouTube channel.
                </p>
                <div className="mt-8">
                    <Button asChild>
                        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
                    </Button>
                </div>
            </div>
          </div>
        </section>
        <div className="flex justify-center">
            <Button asChild variant="link">
                <Link href="/">Back to Home</Link>
            </Button>
        </div>
      </main>
    </div>
  );
}
