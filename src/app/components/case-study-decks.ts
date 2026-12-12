import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-chefconnect-deck',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="w-full mx-auto bg-[#f7f7f5] text-[#1a1a1a] border-[3px] border-[#1b0f3a] rounded-[22px] overflow-hidden shadow-[8px_8px_0_#1b0f3a]"
      [class.max-w-[960px]]="!zoomed()"
      [class.max-w-[1220px]]="zoomed()"
    >
      <!-- Hero Banner -->
      <div class="relative bg-gradient-to-br from-[#eef5f0] via-[#f7f7f5] to-[#ffe8d6] p-8 sm:p-12 border-b-[3px] border-[#1b0f3a]">
        <div class="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
          <div>
            <span class="inline-block text-xs font-bold uppercase tracking-wider text-[#1b5e3a] mb-2">
              UI/UX Case Study · Mobile App
            </span>
            <h2 class="font-display font-extrabold text-[44px] sm:text-[60px] leading-[0.95] text-[#1b5e3a] mb-3">
              ChefConnect
            </h2>
            <p class="text-lg font-medium text-[#374151] max-w-md mb-6">
              On-demand private chef discovery, customized menus, and real-time slot booking for
              home dining &amp; private events.
            </p>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white/90 border-2 border-[#1b0f3a] rounded-2xl p-4 text-xs">
              <div>
                <span class="block text-[#6b7280] font-medium">Project</span>
                <strong class="text-sm text-[#1a1a1a]">ChefConnect</strong>
              </div>
              <div>
                <span class="block text-[#6b7280] font-medium">Service</span>
                <strong class="text-sm text-[#1a1a1a]">Chef Booking</strong>
              </div>
              <div>
                <span class="block text-[#6b7280] font-medium">Tools</span>
                <strong class="text-sm text-[#1a1a1a]">Figma</strong>
              </div>
              <div>
                <span class="block text-[#6b7280] font-medium">Designed By</span>
                <strong class="text-sm text-[#1a1a1a]">Samruddhi I.</strong>
              </div>
            </div>
          </div>

          <!-- Crisp Vector Phone Mockup -->
          <div class="flex justify-center">
            <div class="w-[220px] rounded-[30px] border-[4px] border-[#1a1a1a] bg-white p-3 shadow-[8px_8px_0_#1b5e3a] rotate-2">
              <div class="w-14 h-1.5 bg-[#1a1a1a] rounded-full mx-auto mb-3"></div>
              <div class="rounded-2xl bg-[#eef5f0] p-3 mb-3">
                <div class="flex items-center justify-between text-[11px] font-bold text-[#1b5e3a] mb-1">
                  <span>ChefConnect</span>
                  <span>Pune · Today</span>
                </div>
                <div class="text-sm font-extrabold text-[#1a1a1a] leading-tight">
                  Book a private chef for tonight
                </div>
              </div>
              <div class="space-y-2">
                <div class="rounded-xl border border-[#e5e7eb] p-2.5 flex items-center justify-between bg-white">
                  <div>
                    <div class="text-xs font-bold">Chef Aarav Kulkarni</div>
                    <div class="text-[10px] text-[#6b7280]">Modern Indian · 4.9 ★</div>
                  </div>
                  <span class="text-[11px] font-bold text-[#1b5e3a]">₹1,800</span>
                </div>
                <div class="rounded-xl border border-[#e5e7eb] p-2.5 flex items-center justify-between bg-white">
                  <div>
                    <div class="text-xs font-bold">Chef Meera Nair</div>
                    <div class="text-[10px] text-[#6b7280]">Coastal &amp; Thai · 4.8 ★</div>
                  </div>
                  <span class="text-[11px] font-bold text-[#1b5e3a]">₹2,100</span>
                </div>
                <div class="rounded-xl bg-[#1b5e3a] text-white text-center py-2 text-xs font-bold">
                  Check Live Slots
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- About, Vision, Purpose, Mission -->
      <div class="p-8 sm:p-10 border-b-2 border-[#e5e7eb]">
        <h3 class="font-display font-extrabold text-3xl text-[#1b5e3a] mb-3">01. About the Project</h3>
        <p class="text-base leading-relaxed text-[#374151] max-w-3xl mb-6">
          ChefConnect is a digital platform that allows users to discover, book, and communicate
          with professional chefs for home dining, private events, and corporate gatherings. The
          app focuses on convenience, personalization, and direct chef–customer interaction so
          hosts enjoy restaurant-quality meals in their own space.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-white border-2 border-[#1b0f3a] rounded-2xl p-5">
            <h4 class="font-display font-bold text-lg text-[#1b5e3a] mb-1.5">Vision</h4>
            <p class="text-sm text-[#4b5563] m-0">
              Become the most trusted on-demand chef booking platform for memorable private dining.
            </p>
          </div>
          <div class="bg-white border-2 border-[#1b0f3a] rounded-2xl p-5">
            <h4 class="font-display font-bold text-lg text-[#1b5e3a] mb-1.5">Purpose</h4>
            <p class="text-sm text-[#4b5563] m-0">
              Make finding verified culinary talent effortless with clear menus and upfront rates.
            </p>
          </div>
          <div class="bg-white border-2 border-[#1b0f3a] rounded-2xl p-5">
            <h4 class="font-display font-bold text-lg text-[#1b5e3a] mb-1.5">Mission</h4>
            <p class="text-sm text-[#4b5563] m-0">
              Empower chefs with flexible scheduling while giving hosts stress-free event dining.
            </p>
          </div>
        </div>
      </div>

      <!-- Problem & Solution -->
      <div class="p-8 sm:p-10 border-b-2 border-[#e5e7eb] bg-white">
        <h3 class="font-display font-extrabold text-3xl text-[#1b5e3a] mb-5">02. Problem &amp; Solution</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="rounded-2xl border-2 border-[#1b0f3a] bg-[#f4978e]/25 p-6">
            <div class="text-xs font-bold uppercase tracking-wider text-[#9b2226] mb-2">The Problem</div>
            <ul class="m-0 pl-4 space-y-2 text-sm text-[#1a1a1a]">
              <li>Finding reliable, verified private chefs for home events takes days of referrals.</li>
              <li>Pricing and menu customization are unclear until long WhatsApp negotiations.</li>
              <li>No live calendar visibility leads to double bookings and last-minute cancellations.</li>
              <li>Hosts lack direct tools to share kitchen equipment or allergy notes upfront.</li>
            </ul>
          </div>

          <div class="rounded-2xl border-2 border-[#1b0f3a] bg-[#d8f3dc]/60 p-6">
            <div class="text-xs font-bold uppercase tracking-wider text-[#1b5e3a] mb-2">The Solution</div>
            <ul class="m-0 pl-4 space-y-2 text-sm text-[#1a1a1a]">
              <li>Curated chef profiles with verified badges, tasting menus, and authentic reviews.</li>
              <li>Transparent per-guest and per-hour pricing calculated dynamically before checkout.</li>
              <li>Real-time slot calendar showing instant availability for same-week bookings.</li>
              <li>In-app prep checklist and direct chef chat for dietary and kitchen preferences.</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Key Features + UI Screens -->
      <div class="p-8 sm:p-10 border-b-2 border-[#e5e7eb]">
        <h3 class="font-display font-extrabold text-3xl text-[#1b5e3a] mb-6">
          03. Key Features &amp; High-Fidelity Screens
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <!-- Screen 1 -->
          <div class="bg-white border-2 border-[#1b0f3a] rounded-2xl p-4 flex flex-col justify-between">
            <div>
              <div class="text-xs font-bold text-[#1b5e3a] mb-2">01 · Smart Chef Search</div>
              <div class="rounded-xl border border-[#d1d5db] bg-[#f9fafb] p-3 text-xs space-y-2">
                <div class="rounded-lg bg-white border border-[#e5e7eb] px-2.5 py-1.5 text-[#6b7280]">
                  Search cuisine, chef, or city...
                </div>
                <div class="flex gap-1.5 text-[10px] font-bold">
                  <span class="px-2 py-0.5 rounded bg-[#1b5e3a] text-white">Indian</span>
                  <span class="px-2 py-0.5 rounded bg-[#e5e7eb]">Italian</span>
                  <span class="px-2 py-0.5 rounded bg-[#e5e7eb]">Pastry</span>
                </div>
                <div class="rounded-lg bg-white border border-[#e5e7eb] p-2">
                  <div class="font-bold">Chef Kabir Rao · 4.9 ★</div>
                  <div class="text-[10px] text-[#6b7280]">120+ events · From ₹1,600/hr</div>
                </div>
              </div>
            </div>
            <p class="text-xs text-[#4b5563] mt-3 mb-0">
              Filter by cuisine, budget range, ratings, and verified hygiene credentials.
            </p>
          </div>

          <!-- Screen 2 -->
          <div class="bg-white border-2 border-[#1b0f3a] rounded-2xl p-4 flex flex-col justify-between">
            <div>
              <div class="text-xs font-bold text-[#1b5e3a] mb-2">02 · Live Date &amp; Slots</div>
              <div class="rounded-xl border border-[#d1d5db] bg-[#f9fafb] p-3 text-xs space-y-2">
                <div class="font-bold text-[11px]">Select Date &amp; Time</div>
                <div class="grid grid-cols-4 gap-1 text-center text-[10px] font-bold">
                  <span class="p-1 rounded bg-white border">Fri 12</span>
                  <span class="p-1 rounded bg-[#1b5e3a] text-white">Sat 13</span>
                  <span class="p-1 rounded bg-white border">Sun 14</span>
                  <span class="p-1 rounded bg-white border">Mon 15</span>
                </div>
                <div class="grid grid-cols-2 gap-1.5 text-[10px] font-bold">
                  <span class="p-1.5 rounded bg-[#eef5f0] border border-[#1b5e3a] text-[#1b5e3a] text-center">
                    7:30 PM ✓
                  </span>
                  <span class="p-1.5 rounded bg-white border text-center">8:30 PM</span>
                </div>
              </div>
            </div>
            <p class="text-xs text-[#4b5563] mt-3 mb-0">
              Real-time calendar sync avoids back-and-forth calls and confirms slots instantly.
            </p>
          </div>

          <!-- Screen 3 -->
          <div class="bg-white border-2 border-[#1b0f3a] rounded-2xl p-4 flex flex-col justify-between">
            <div>
              <div class="text-xs font-bold text-[#1b5e3a] mb-2">03 · Menu Customizer</div>
              <div class="rounded-xl border border-[#d1d5db] bg-[#f9fafb] p-3 text-xs space-y-2">
                <div class="flex justify-between font-bold text-[11px]">
                  <span>4-Course Dinner</span>
                  <span>6 Guests</span>
                </div>
                <div class="rounded bg-white border p-1.5 text-[10px]">✓ Starter: Truffle Kulcha</div>
                <div class="rounded bg-white border p-1.5 text-[10px]">✓ Main: Malabar Curry</div>
                <div class="rounded bg-[#eef5f0] p-1.5 text-[10px] font-bold text-[#1b5e3a]">
                  Note: Nut-free dessert
                </div>
              </div>
            </div>
            <p class="text-xs text-[#4b5563] mt-3 mb-0">
              Pick courses, adjust guest count, and attach allergy or spice notes in one screen.
            </p>
          </div>

          <!-- Screen 4 -->
          <div class="bg-white border-2 border-[#1b0f3a] rounded-2xl p-4 flex flex-col justify-between">
            <div>
              <div class="text-xs font-bold text-[#1b5e3a] mb-2">04 · Booking Confirmed</div>
              <div class="rounded-xl border border-[#d1d5db] bg-[#eef5f0] p-3 text-xs space-y-2 text-center">
                <div class="w-8 h-8 rounded-full bg-[#1b5e3a] text-white grid place-items-center mx-auto">
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">check</mat-icon>
                </div>
                <div class="font-bold text-[#1b5e3a]">Chef Aarav Booked!</div>
                <div class="text-[10px] text-[#374151]">Sat 13 · 7:30 PM · Kitchen Prep Ready</div>
                <div class="rounded-lg bg-white border border-[#1b5e3a] py-1 text-[10px] font-bold text-[#1b5e3a]">
                  Open Chef Chat
                </div>
              </div>
            </div>
            <p class="text-xs text-[#4b5563] mt-3 mb-0">
              Instant confirmation receipt with live arrival tracker and direct chat thread.
            </p>
          </div>
        </div>
      </div>

      <!-- Design System, Process, Personas & Flow -->
      <div class="p-8 sm:p-10 bg-white space-y-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="border-2 border-[#1b0f3a] rounded-2xl p-5 bg-[#f7f7f5]">
            <h4 class="font-display font-bold text-xl text-[#1b5e3a] mb-3">
              04. Typography &amp; Color Brand
            </h4>
            <div class="flex flex-wrap gap-3 mb-4">
              <div class="flex items-center gap-2 bg-white border border-[#d1d5db] rounded-lg px-3 py-1.5 text-xs font-bold">
                <span class="w-4 h-4 rounded bg-[#1b5e3a]"></span> #1B5E3A
              </div>
              <div class="flex items-center gap-2 bg-white border border-[#d1d5db] rounded-lg px-3 py-1.5 text-xs font-bold">
                <span class="w-4 h-4 rounded bg-[#1a1a1a]"></span> #1A1A1A
              </div>
              <div class="flex items-center gap-2 bg-white border border-[#d1d5db] rounded-lg px-3 py-1.5 text-xs font-bold">
                <span class="w-4 h-4 rounded bg-[#f7f7f5] border"></span> #F7F7F5
              </div>
              <div class="flex items-center gap-2 bg-white border border-[#d1d5db] rounded-lg px-3 py-1.5 text-xs font-bold">
                <span class="w-4 h-4 rounded bg-[#f5a67e]"></span> #F5A67E
              </div>
            </div>
            <p class="text-sm text-[#4b5563] m-0">
              <strong>Poppins</strong> paired with warm culinary green and neutral stone surfaces for
              clarity, high contrast, and effortless scanning on mobile.
            </p>
          </div>

          <div class="border-2 border-[#1b0f3a] rounded-2xl p-5 bg-[#f7f7f5]">
            <h4 class="font-display font-bold text-xl text-[#1b5e3a] mb-3">
              05. Design Process &amp; Research Insights
            </h4>
            <div class="flex flex-wrap items-center gap-2 text-xs font-bold mb-3">
              <span class="px-2.5 py-1 rounded-full bg-[#1b5e3a] text-white">1. Discover</span>
              <span>→</span>
              <span class="px-2.5 py-1 rounded-full bg-white border border-[#1b0f3a]">2. Define</span>
              <span>→</span>
              <span class="px-2.5 py-1 rounded-full bg-white border border-[#1b0f3a]">3. Ideate</span>
              <span>→</span>
              <span class="px-2.5 py-1 rounded-full bg-white border border-[#1b0f3a]">4. Design</span>
              <span>→</span>
              <span class="px-2.5 py-1 rounded-full bg-white border border-[#1b0f3a]">5. Test</span>
            </div>
            <p class="text-sm text-[#4b5563] m-0">
              Surveyed hosts prioritized fast last-minute booking, verified hygiene scores,
              upfront pricing, and live availability.
            </p>
          </div>
        </div>

        <div>
          <h4 class="font-display font-bold text-xl text-[#1b5e3a] mb-3">
            06. User Personas &amp; Core Booking Flow
          </h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div class="border-2 border-[#1b0f3a] rounded-2xl p-4 bg-[#f7f7f5]">
              <div class="font-bold text-base">Rahul Verma · 31, Product Lead</div>
              <p class="text-sm text-[#4b5563] mt-1 mb-0">
                Hosts intimate weekend dinners; wants fast chef discovery by cuisine and clear
                upfront rates without calling agencies.
              </p>
            </div>
            <div class="border-2 border-[#1b0f3a] rounded-2xl p-4 bg-[#f7f7f5]">
              <div class="font-bold text-base">Neha Sharma · 35, Family Event Host</div>
              <p class="text-sm text-[#4b5563] mt-1 mb-0">
                Organizes milestone dinners at home; needs dietary customization, verified hygiene
                ratings, and live prep updates.
              </p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 text-xs font-bold bg-[#eef5f0] border-2 border-[#1b0f3a] rounded-2xl p-4">
            <span class="px-3 py-1.5 rounded-xl bg-white border border-[#1b5e3a]">Onboarding</span>
            <span>→</span>
            <span class="px-3 py-1.5 rounded-xl bg-white border border-[#1b5e3a]">Cuisine Search</span>
            <span>→</span>
            <span class="px-3 py-1.5 rounded-xl bg-white border border-[#1b5e3a]">Chef Profile &amp; Reviews</span>
            <span>→</span>
            <span class="px-3 py-1.5 rounded-xl bg-white border border-[#1b5e3a]">Live Slot &amp; Menu</span>
            <span>→</span>
            <span class="px-3 py-1.5 rounded-xl bg-[#1b5e3a] text-white">Confirmed + Live Chat</span>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ChefConnectDeck {
  readonly zoomed = input(false);
}

@Component({
  selector: 'app-journeycraft-deck',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="w-full mx-auto bg-[#e8f4ff] text-[#0b1b3a] border-[3px] border-[#1b0f3a] rounded-[22px] overflow-hidden shadow-[8px_8px_0_#1b0f3a]"
      [class.max-w-[960px]]="!zoomed()"
      [class.max-w-[1220px]]="zoomed()"
    >
      <!-- Hero Banner -->
      <div class="bg-gradient-to-br from-[#8ecaff] via-[#b9dcff] to-[#dff0ff] p-8 sm:p-12 border-b-[3px] border-[#1b0f3a]">
        <div class="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
          <div>
            <span class="inline-block text-xs font-bold uppercase tracking-wider text-[#000080] mb-2">
              UI Case Study · Travel Ticket Booking
            </span>
            <h2 class="font-display font-extrabold text-[44px] sm:text-[60px] leading-[0.95] text-[#000080] mb-3">
              Journey Craft
            </h2>
            <p class="text-lg font-medium text-[#112a5c] max-w-md mb-6">
              A travel planning and ticket booking app built for fast route discovery, live seat
              selection, and organized trip itineraries.
            </p>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white/90 border-2 border-[#1b0f3a] rounded-2xl p-4 text-xs">
              <div>
                <span class="block text-[#4b6088] font-medium">Project</span>
                <strong class="text-sm text-[#0b1b3a]">Journey Craft</strong>
              </div>
              <div>
                <span class="block text-[#4b6088] font-medium">Service</span>
                <strong class="text-sm text-[#0b1b3a]">Ticket Booking</strong>
              </div>
              <div>
                <span class="block text-[#4b6088] font-medium">Tools Used</span>
                <strong class="text-sm text-[#0b1b3a]">Figma</strong>
              </div>
              <div>
                <span class="block text-[#4b6088] font-medium">Design By</span>
                <strong class="text-sm text-[#0b1b3a]">Samruddhi I.</strong>
              </div>
            </div>
          </div>

          <!-- Crisp Vector Phone Mockup -->
          <div class="flex justify-center">
            <div class="w-[220px] rounded-[30px] border-[4px] border-[#0b1b3a] bg-white p-3 shadow-[8px_8px_0_#000080] -rotate-2">
              <div class="w-14 h-1.5 bg-[#0b1b3a] rounded-full mx-auto mb-3"></div>
              <div class="rounded-2xl bg-[#000080] text-white p-3 mb-3">
                <div class="flex items-center justify-between text-[11px] font-bold text-[#7dd3fc] mb-1">
                  <span>Journey Craft</span>
                  <span>Pune → Goa</span>
                </div>
                <div class="text-sm font-extrabold leading-tight">
                  14 Dec · 2 Travellers · AC Sleeper
                </div>
              </div>
              <div class="space-y-2">
                <div class="rounded-xl border border-[#dbeafe] p-2.5 bg-[#f8fbff]">
                  <div class="flex justify-between text-xs font-bold">
                    <span>06:30 AM – 03:15 PM</span>
                    <span class="text-[#000080]">₹1,150</span>
                  </div>
                  <div class="text-[10px] text-[#4b6088]">12 seats available · Live tracking</div>
                </div>
                <div class="rounded-xl border border-[#dbeafe] p-2.5 bg-white">
                  <div class="flex justify-between text-xs font-bold">
                    <span>09:00 PM – 06:00 AM</span>
                    <span class="text-[#000080]">₹1,420</span>
                  </div>
                  <div class="text-[10px] text-[#16a34a] font-bold">Window seats open</div>
                </div>
                <div class="rounded-xl bg-[#03bfff] text-[#0b1b3a] text-center py-2 text-xs font-extrabold">
                  Pick Live Seat
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 01. About Project -->
      <div class="p-8 sm:p-10 border-b-2 border-[#bfdbfe] bg-white">
        <h3 class="font-display font-extrabold text-3xl text-[#000080] mb-3">01. About Project</h3>
        <p class="text-base leading-relaxed text-[#1e3a5f] max-w-3xl mb-6">
          Journey Craft is a ticket booking and trip-planning platform focused on making route
          discovery and reservations fast, simple, and reliable. Users can compare options, pick
          live seats, and keep itineraries and budgets organized in one place.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-[#eff7ff] border-2 border-[#1b0f3a] rounded-2xl p-5">
            <h4 class="font-display font-bold text-lg text-[#000080] mb-1.5">Mission</h4>
            <p class="text-sm text-[#1e3a5f] m-0">
              Make travel planning simple, fast, and enjoyable with a single screen flow to
              discover, compare, and book journeys with confidence.
            </p>
          </div>
          <div class="bg-[#eff7ff] border-2 border-[#1b0f3a] rounded-2xl p-5">
            <h4 class="font-display font-bold text-lg text-[#000080] mb-1.5">Vision</h4>
            <p class="text-sm text-[#1e3a5f] m-0">
              Become a trusted travel companion that empowers explorers through clear information
              architecture and intuitive mobile UI.
            </p>
          </div>
        </div>
      </div>

      <!-- 02. Style Guide & Logo Concept -->
      <div class="p-8 sm:p-10 border-b-2 border-[#bfdbfe] bg-[#f4f9ff]">
        <h3 class="font-display font-extrabold text-3xl text-[#000080] mb-5">
          02. Style Guide, Grid &amp; Brand Mark
        </h3>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div class="bg-white border-2 border-[#1b0f3a] rounded-2xl p-5">
            <h4 class="font-display font-bold text-lg text-[#000080] mb-3">Color Palette</h4>
            <div class="grid grid-cols-2 gap-2.5 text-xs font-bold">
              <div class="rounded-lg bg-[#000080] text-white p-2.5">#000080 Primary</div>
              <div class="rounded-lg bg-[#03bfff] text-[#0b1b3a] p-2.5">#03BFFF Sky</div>
              <div class="rounded-lg bg-[#5257ff] text-white p-2.5">#5257FF Indigo</div>
              <div class="rounded-lg bg-[#1fff5b] text-[#0b1b3a] p-2.5">#1FFF5B Mint</div>
            </div>
          </div>

          <div class="bg-white border-2 border-[#1b0f3a] rounded-2xl p-5">
            <h4 class="font-display font-bold text-lg text-[#000080] mb-3">Typography &amp; Grid</h4>
            <div class="text-3xl font-extrabold text-[#000080] mb-1">Aa Poppins</div>
            <p class="text-xs text-[#3b5580] mb-3">Title 32px · Body 16px · Button 14px</p>
            <div class="grid grid-cols-4 gap-1.5 h-8">
              <div class="bg-[#b9dcff] rounded"></div>
              <div class="bg-[#b9dcff] rounded"></div>
              <div class="bg-[#b9dcff] rounded"></div>
              <div class="bg-[#b9dcff] rounded"></div>
            </div>
            <p class="text-[11px] text-[#4b6088] mt-2 mb-0">4-column mobile grid · 16px gutter</p>
          </div>

          <div class="bg-white border-2 border-[#1b0f3a] rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <h4 class="font-display font-bold text-lg text-[#000080] mb-2">Logo Concept</h4>
              <p class="text-xs text-[#3b5580] mb-3">
                Circular horizon path representing continuous, stress-free journeys from booking to
                arrival.
              </p>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full border-[5px] border-[#03bfff] grid place-items-center bg-[#f0f9ff]">
                <mat-icon class="text-[#000080] !text-[22px] !w-[22px] !h-[22px]">flight_takeoff</mat-icon>
              </div>
              <div>
                <div class="font-display font-extrabold text-base text-[#000080]">Journey Craft</div>
                <div class="text-[11px] text-[#4b6088]">Travel Ticket Booking App</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 03. Key Features & Crisp Screen Showcase -->
      <div class="p-8 sm:p-10 bg-white">
        <h3 class="font-display font-extrabold text-3xl text-[#000080] mb-6">
          03. Key Features &amp; Interactive Screen Flow
        </h3>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <!-- Screen 1: Route Search -->
          <div class="border-2 border-[#1b0f3a] rounded-2xl p-4 bg-[#f4f9ff]">
            <div class="text-xs font-bold text-[#000080] mb-2">01 · Smart Route Search</div>
            <div class="rounded-xl bg-white border border-[#bfdbfe] p-3 text-xs space-y-2">
              <div class="flex gap-1 font-bold text-[10px]">
                <span class="px-2 py-0.5 rounded bg-[#000080] text-white">Bus</span>
                <span class="px-2 py-0.5 rounded bg-[#e0efff]">Train</span>
                <span class="px-2 py-0.5 rounded bg-[#e0efff]">Flight</span>
              </div>
              <div class="rounded border p-1.5 font-medium">From: Mumbai Central</div>
              <div class="rounded border p-1.5 font-medium">To: Pune Station</div>
              <div class="rounded bg-[#03bfff] text-[#0b1b3a] text-center py-1.5 font-bold">
                Search Routes
              </div>
            </div>
            <p class="text-xs text-[#3b5580] mt-3 mb-0">
              Switch transport modes in one tap with smart recent routes and instant filters.
            </p>
          </div>

          <!-- Screen 2: Live Results -->
          <div class="border-2 border-[#1b0f3a] rounded-2xl p-4 bg-[#f4f9ff]">
            <div class="text-xs font-bold text-[#000080] mb-2">02 · Transparent Comparison</div>
            <div class="rounded-xl bg-white border border-[#bfdbfe] p-3 text-xs space-y-2">
              <div class="rounded border p-2">
                <div class="flex justify-between font-bold">
                  <span>Express Volvo</span>
                  <span class="text-[#000080]">₹780</span>
                </div>
                <div class="text-[10px] text-[#4b6088]">3h 15m · WiFi · Live GPS</div>
              </div>
              <div class="rounded border p-2">
                <div class="flex justify-between font-bold">
                  <span>Deccan Queen</span>
                  <span class="text-[#000080]">₹540</span>
                </div>
                <div class="text-[10px] text-[#16a34a] font-bold">Fastest · 9 seats left</div>
              </div>
            </div>
            <p class="text-xs text-[#3b5580] mt-3 mb-0">
              Clear arrival times, amenities, and remaining seat counts at a glance.
            </p>
          </div>

          <!-- Screen 3: Seat Availability -->
          <div class="border-2 border-[#1b0f3a] rounded-2xl p-4 bg-[#f4f9ff]">
            <div class="text-xs font-bold text-[#000080] mb-2">03 · Real-Time Seat Map</div>
            <div class="rounded-xl bg-white border border-[#bfdbfe] p-3 text-xs">
              <div class="grid grid-cols-4 gap-1.5 text-center text-[10px] font-bold mb-2">
                <span class="p-1.5 rounded bg-[#e5e7eb] text-[#6b7280]">1A</span>
                <span class="p-1.5 rounded bg-[#1fff5b] text-[#0b1b3a] border border-[#0b1b3a]">1B</span>
                <span class="p-1.5 rounded bg-[#e0efff]">1C</span>
                <span class="p-1.5 rounded bg-[#e0efff]">1D</span>
                <span class="p-1.5 rounded bg-[#e0efff]">2A</span>
                <span class="p-1.5 rounded bg-[#e5e7eb] text-[#6b7280]">2B</span>
                <span class="p-1.5 rounded bg-[#1fff5b] text-[#0b1b3a] border border-[#0b1b3a]">2C</span>
                <span class="p-1.5 rounded bg-[#e0efff]">2D</span>
              </div>
              <div class="text-[10px] font-bold text-[#000080] text-center">
                Selected: 1B, 2C · ₹1,560
              </div>
            </div>
            <p class="text-xs text-[#3b5580] mt-3 mb-0">
              Live seat lock with instant fare calculation as travellers pick seats.
            </p>
          </div>

          <!-- Screen 4: Digital Pass -->
          <div class="border-2 border-[#1b0f3a] rounded-2xl p-4 bg-[#f4f9ff]">
            <div class="text-xs font-bold text-[#000080] mb-2">04 · Boarding Pass &amp; Sync</div>
            <div class="rounded-xl bg-[#000080] text-white p-3 text-xs space-y-2 text-center">
              <div class="w-8 h-8 rounded-full bg-[#1fff5b] text-[#0b1b3a] grid place-items-center mx-auto">
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">confirmation_number</mat-icon>
              </div>
              <div class="font-bold">Ticket Confirmed</div>
              <div class="text-[10px] text-[#bfdbfe]">PNR #JC-8492 · Seats 1B, 2C</div>
              <div class="rounded bg-white text-[#000080] py-1 text-[10px] font-bold">
                Offline QR Pass Ready
              </div>
            </div>
            <p class="text-xs text-[#3b5580] mt-3 mb-0">
              Scannable QR ticket saved offline with gate and departure reminders.
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class JourneyCraftDeck {
  readonly zoomed = input(false);
}
