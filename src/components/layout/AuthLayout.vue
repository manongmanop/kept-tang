<template>
  <main class="min-h-screen bg-white lg:grid lg:grid-cols-2">

    <!-- Branding Section -->
    <section class="bg-primary text-white
                    rounded-b-[28px]
                    px-6 pt-12 pb-8
                    lg:rounded-none
                    lg:flex lg:items-center
                    lg:justify-center
                    lg:px-12 lg:py-16">

      <slot name="branding" />

    </section>

    <!-- Form Section -->
    <section class="flex flex-1 flex-col
                    px-6 py-8
                    lg:items-center
                    lg:justify-center
                    lg:px-12 lg:py-16">

      <div class="w-full max-w-md">
        <slot name="content" />
      </div>

    </section>

  </main>
</template>