export default function Footer() {
  return (
    <footer className="bg-p5-darker border-t border-p5-gray/50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-p5-red font-heading font-black text-xl">P5R</span>
              <span className="text-p5-white font-heading text-sm">WIKI</span>
            </div>
            <p className="text-p5-gray-light text-sm">
              女神异闻录5皇家版完全攻略站
            </p>
            <p className="text-p5-gray-light text-xs mt-2">
              所有游戏内容版权归 ATLUS / SEGA 所有
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-p5-white font-heading text-sm uppercase tracking-wider mb-4">
              快速导航
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="/persona" className="text-p5-gray-light hover:text-p5-red transition-colors text-sm">
                  Persona 图鉴
                </a>
              </li>
              <li>
                <a href="/confidants" className="text-p5-gray-light hover:text-p5-red transition-colors text-sm">
                  Co-op 指南
                </a>
              </li>
              <li>
                <a href="/palaces" className="text-p5-gray-light hover:text-p5-red transition-colors text-sm">
                  殿堂攻略
                </a>
              </li>
              <li>
                <a href="/velvet-room" className="text-p5-gray-light hover:text-p5-red transition-colors text-sm">
                  合成模拟器
                </a>
              </li>
            </ul>
          </div>

          {/* Data Sources */}
          <div>
            <h3 className="text-p5-white font-heading text-sm uppercase tracking-wider mb-4">
              数据来源
            </h3>
            <ul className="space-y-2 text-xs text-p5-gray-light">
              <li>
                <a 
                  href="https://wiki.biligame.com/persona" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-p5-red transition-colors"
                >
                  P5R 中文 Wiki
                </a>
              </li>
              <li>
                <a 
                  href="https://megamitensei.fandom.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-p5-red transition-colors"
                >
                  MegaTen Fandom Wiki
                </a>
              </li>
              <li>
                <a 
                  href="https://samurai-gamers.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-p5-red transition-colors"
                >
                  Samurai Gamers
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-p5-gray/30">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-p5-gray-light text-xs">
              © 2026 P5R Wiki - 仅供学习交流使用
            </p>
            <p className="text-p5-gray-light text-xs mt-2 md:mt-0">
              建议使用 Chrome / Edge / Firefox 浏览器访问
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
