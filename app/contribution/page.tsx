
export default function ContributionPage() {
  return (
    <main>
      <section className="mx-auto max-w-[1200px] px-7 pt-28 pb-8 sm:px-8">
        <div className="max-w-[1040px]">

          {/* Page Header */}
          <div className="border-b border-neutral-300 pb-8">
            <p className="text-[11px] tracking-[0.2em] text-neutral-400">
              CONTRIBUTION
            </p>

            <h1 className="mt-2 font-serif text-[25px] tracking-tight sm:text-[40px]">
              寄稿について
            </h1>

            <p className="mt-1 max-w-[560px] text-[14px] leading-[1.9] text-neutral-500">
              映画について考える文章を募集しています。
            </p>
          </div>

          {/* Introduction */}
          <div className="mt-5 max-w-[680px]">
            <p className="font-serif text-[17px] leading-[1.9] tracking-tight sm:text-[22px]">
              映画から世界へ向けて思考を開く文章を
            </p>

            <div className="mt-4 space-y-7 text-[14px] leading-[2.1] text-neutral-600">
              <p>
                CONTRECHAMPでは、映画について考える文章を募集しています。
              <br />
                映画をめぐる批評、エッセイ、対話など、
                <br />
                一本の映画を起点として、そこから別の場所へ思考を広げていく文章をお待ちしています。
                <br />
                新作・旧作は問いません。ただ映画を紹介するだけではなく、
                <br />
                映画について考えることそのものが文章のなかにあることを重視します。
              </p>
            </div>
          </div>

          {/* Editorial Process */}
          <div className="mt-4 border-t border-neutral-300 pt-8">

            <div className="mt-0 max-w-[680px]">
              <h2 className="font-serif text-[18px] tracking-tight sm:text-[24px]">
                掲載について
              </h2>

              <div className="mt-6 space-y-6 text-[14px] leading-[2.1] text-neutral-600">
                <p>
                  お送りいただいた文章は、編集部で確認します。
                  <br />
                  すべての文章を掲載するのではなく、
                  <br />
                  CONTRECHAMPの考える批評の場にふさわしい文章を選び、
                  掲載します。
                  <br />
                  形式や題材をあらかじめ限定することはしません。
                  その文章によって、映画の見え方が少し変わること。
                  <br />
                  そのことを大切にしています。
                </p>

                <p>
                  掲載にあたって、内容や構成について
                  ご相談させていただく場合があります。
                </p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="mt-3 border-t border-neutral-300 pt-8">
            <p className="text-[11px] tracking-[0.2em] text-neutral-400">
              CONTACT
            </p>

            <div className="mt-2 max-w-[680px]">
              <h2 className="font-serif text-[18px] tracking-tight sm:text-[24px]">
                ご寄稿を希望される方へ
              </h2>

              <div className="mt-5 max-w-[560px] text-[14px] leading-[1.8] text-neutral-600">
                <p>
                  ご寄稿に関するお問い合わせは、以下のメールアドレスまでご連絡ください。
                </p>

                <a
                  href="mailto:contrecamp.info@gmail.com"
                  className="mt-1 inline-block border-b border-neutral-400 pb-1 text-[14px] tracking-[0.02em] text-neutral-800 transition-opacity hover:opacity-50"
                >
                  contrecamp.info@gmail.com
                </a>

                <p className="mt-2">
                  原稿の募集方法や掲載に関する詳細については、お問い合わせいただいた際にご案内します。
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
