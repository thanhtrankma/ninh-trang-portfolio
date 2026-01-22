import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Target, 
  Heart,
  Shield,
  CheckCircle,
  Calendar,
  Users,
  FileText,
  Github,
  Linkedin,
  ChevronDown
} from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'experience', 'skills', 'projects'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="relative">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-400 via-pink-300 to-purple-300 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 mt-1"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-full px-6 py-4 mt-4">
            <div className="flex justify-between items-center">
              <motion.h1 
                className="text-xl font-bold text-gradient"
                whileHover={{ scale: 1.05 }}
              >
                Trang Portfolio
              </motion.h1>
              <div className="hidden md:flex space-x-8">
                {[
                  { id: 'hero', label: 'Giới thiệu' },
                  { id: 'about', label: 'Về tôi' },
                  { id: 'experience', label: 'Kinh nghiệm' },
                  { id: 'skills', label: 'Kỹ năng' },
                  { id: 'projects', label: 'Dự án' }
                ].map(({ id, label }) => (
                  <motion.button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className={`text-sm font-medium transition-colors ${
                      activeSection === id ? 'text-primary font-bold' : 'text-gray-600 hover:text-gray-900'
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {label}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-4 pt-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="text-center max-w-4xl"
        >
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <div className="w-40 h-40 mx-auto mb-6 rounded-full glass p-1">
              <img src="/images/avatar.jpg" alt="Ninh Thị Thuỳ Trang" className="w-full h-full object-cover rounded-full" />
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            Ninh Thị Thuỳ <span className="text-gradient">Trang</span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <Shield className="text-primary" size={24} />
            <p className="text-xl md:text-2xl text-gray-700">
              Chuyên viên An toàn thông tin (GRC)
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 mb-8 text-gray-600"
          >
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>06/12/2002</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={18} />
              <span>0942643358</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={18} />
              <span>trangninh187@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span>An Khánh, Hải Phòng</span>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-4"
          >
            <motion.button
              onClick={() => scrollToSection('about')}
              className="glass px-8 py-3 rounded-full font-medium hover-lift text-gray-700"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Khám phá thêm
            </motion.button>
            <motion.a
              href="mailto:trangninh187@gmail.com"
              className="bg-gradient-to-r from-pink-400 to-pink-300 px-8 py-3 rounded-full font-medium hover-lift text-white shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Liên hệ
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-12"
          >
            <ChevronDown className="mx-auto animate-bounce text-gray-500" size={32} />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Về <span className="text-gradient">Tôi</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Career Goals */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 hover-lift"
            >
              <div className="flex items-center gap-3 mb-6">
                <Target className="text-pink-500" size={32} />
                <h3 className="text-2xl font-bold">Mục tiêu nghề nghiệp</h3>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-lg text-pink-600 mb-2">Ngắn hạn</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Tìm kiếm cơ hội với vị trí GRC để phát triển các kỹ năng và kiến thức trong lĩnh vực 
                    Chính sách an toàn thông tin cũng như đánh giá, quản lý rủi ro cho các hệ thống thông tin.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-lg text-purple-500 mb-2">Dài hạn</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Trở thành chuyên gia trong lĩnh vực GRC Security, đóng góp vào việc xây dựng và triển khai 
                    các chính sách an ninh thông tin toàn diện, đảm bảo tuân thủ quy định pháp lý và nâng cao 
                    hiệu quả quản lý rủi ro cho tổ chức.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 hover-lift"
            >
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="text-purple-400" size={32} />
                <h3 className="text-2xl font-bold">Học vấn</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-purple-400 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h4 className="font-semibold text-lg">Học viện Kỹ thuật mật mã</h4>
                    <p className="text-gray-700">Ngành An toàn thông tin</p>
                    <p className="text-sm text-gray-600">2020 - 2025</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Activities */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 hover-lift md:col-span-2"
            >
              <div className="flex items-center gap-3 mb-6">
                <Heart className="text-pink-400" size={32} />
                <h3 className="text-2xl font-bold">Hoạt động</h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-lg mb-2">Hội Thanh niên vận động hiến máu Hà Nội</h4>
                  <p className="text-sm text-gray-600 mb-2">2020 - 2023 | Tình nguyện viên</p>
                  <ul className="text-gray-700 space-y-1 text-sm">
                    <li>• Tham gia các hoạt động tình nguyện</li>
                    <li>• Tuyên truyền, vận động mọi người tham gia hiến máu</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-lg mb-2">Câu lạc bộ Volunteer with love</h4>
                  <p className="text-sm text-gray-600 mb-2">2017 - 2019 | Thành viên ban Đối ngoại, Truyền thông</p>
                  <ul className="text-gray-700 space-y-1 text-sm">
                    <li>• Tham gia các hoạt động tình nguyện</li>
                    <li>• Tổ chức sự kiện</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Kinh nghiệm <span className="text-gradient">Làm việc</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 hover-lift"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 glass rounded-lg">
                <Briefcase className="text-pink-500" size={32} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">CMC Cyber Security</h3>
                <p className="text-lg text-pink-600 mb-2">Chuyên viên Tư vấn và đánh giá Tiêu chuẩn An toàn thông tin</p>
                <p className="text-gray-600">05/2024 - 12/2025</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-lg mb-4 text-pink-600">Công việc chính</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-pink-500 mt-1 flex-shrink-0" size={18} />
                    <span>Tư vấn và đánh giá Tiêu chuẩn PCI DSS</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-pink-500 mt-1 flex-shrink-0" size={18} />
                    <span>Tư vấn Tiêu chuẩn ISO/IEC 27001</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-pink-500 mt-1 flex-shrink-0" size={18} />
                    <span>Đánh giá rủi ro</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-lg mb-4 text-purple-500">Công việc khác</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-purple-400 mt-1 flex-shrink-0" size={18} />
                    <span>Xây dựng tài liệu: Chính sách, Quy định, Quy trình</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-purple-400 mt-1 flex-shrink-0" size={18} />
                    <span>Tham gia xây dựng checklist cho Tiêu chuẩn quốc gia TCVN 14423</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Các <span className="text-gradient">Kỹ năng</span>
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Professional Skills */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass rounded-2xl p-6 hover-lift"
            >
              <div className="flex items-center gap-3 mb-6">
                <Award className="text-pink-500" size={28} />
                <h3 className="text-xl font-bold">Kỹ năng chuyên môn</h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-pink-500 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">Tư vấn và triển khai PCI DSS, ISO/IEC 27001</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-pink-500 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">Đánh giá rủi ro an toàn thông tin</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-pink-500 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">Xây dựng hệ thống tài liệu bảo mật</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-pink-500 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">Thiết lập và cải tiến ISMS</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-pink-500 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">Đánh giá tuân thủ</span>
                </li>
              </ul>
            </motion.div>

            {/* Tools */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-6 hover-lift"
            >
              <div className="flex items-center gap-3 mb-6">
                <FileText className="text-pink-400" size={28} />
                <h3 className="text-xl font-bold">Công cụ</h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-pink-500 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">MS Excel</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-pink-500 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">MS Word</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-pink-500 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">MS PowerPoint</span>
                </li>
              </ul>
              
              <div className="mt-6 pt-6 border-t border-pink-200">
                <h4 className="font-semibold mb-3">Tiếng Anh</h4>
                <p className="text-sm text-gray-700">Có khả năng đọc hiểu tài liệu Tiếng Anh</p>
              </div>
            </motion.div>

            {/* Soft Skills */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass rounded-2xl p-6 hover-lift"
            >
              <div className="flex items-center gap-3 mb-6">
                <Users className="text-purple-400" size={28} />
                <h3 className="text-xl font-bold">Kỹ năng mềm</h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-purple-400 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">Giao tiếp và trình bày với khách hàng</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-purple-400 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">Làm việc nhóm và phối hợp liên phòng ban</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-purple-400 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">Kỹ năng tư vấn và training nội bộ</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-purple-400 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">Tư duy phân tích và xử lý vấn đề</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-purple-400 mt-1 flex-shrink-0" size={16} />
                  <span className="text-sm">Khả năng nghiên cứu tiêu chuẩn và văn bản quy định</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Các <span className="text-gradient">Dự án</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'PCI DSS level 1 - Ngân Lượng',
                role: 'Leader',
                period: '05/2025 - 06/2025',
                company: 'Công ty Cổ phần Cổng Trung gian Thanh toán Ngân Lượng',
                tasks: [
                  'Xác định phạm vi đánh giá, lập báo cáo',
                  'Hướng dẫn khách hàng cung cấp bằng chứng',
                  'Đánh giá bằng chứng và tư vấn khắc phục GAP',
                  'Viết báo cáo ROC, AOC'
                ]
              },
              {
                title: 'PCI DSS level 2 - GTELPay',
                role: 'Leader',
                period: '10/2024 - 02/2025',
                company: 'GTELPay',
                tasks: [
                  'Hướng dẫn khách hàng cung cấp bằng chứng',
                  'Đánh giá bằng chứng',
                  'Tư vấn khắc phục GAP',
                  'Viết báo cáo SAQ-D, AOC'
                ]
              },
              {
                title: 'Đánh giá rủi ro MBBank',
                role: 'Thành viên',
                period: '08/2025 - 10/2025',
                company: 'Khối CNTT, Khối Dữ liệu MBBank',
                tasks: [
                  'Xây dựng checklist đánh giá',
                  'Hỗ trợ đánh giá rủi ro trực tiếp',
                  'Viết báo cáo rủi ro'
                ]
              },
              {
                title: 'ISO 27001:2022 - Sunteco',
                role: 'Thành viên',
                period: '12/2024 - 01/2025',
                company: 'Công ty cổ phần Sunteco',
                tasks: [
                  'Hỗ trợ khách hàng xây dựng tài liệu'
                ]
              },
              {
                title: 'PCI DSS level 1 - Ngân hàng An Bình',
                role: 'Thành viên',
                period: '07/2024 - 09/2024',
                company: 'Ngân hàng An Bình',
                tasks: [
                  'Tham gia đánh giá bằng chứng',
                  'Viết báo cáo'
                ]
              },
              {
                title: 'PCI DSS level 1 - NeoPay',
                role: 'Thành viên',
                period: '07/2024 - 09/2024',
                company: 'NeoPay',
                tasks: [
                  'Tham gia đánh giá bằng chứng',
                  'Viết báo cáo'
                ]
              },
              {
                title: 'PCI DSS level 2 - VNPT IT',
                role: 'Thành viên',
                period: '07/2024 - 08/2024',
                company: 'VNPT IT',
                tasks: [
                  'Tham gia đánh giá bằng chứng',
                  'Viết báo cáo'
                ]
              },
              {
                title: 'PCI DSS level 1 - BeCake',
                role: 'Thành viên',
                period: '06/2024 - 07/2024',
                company: 'BeCake',
                tasks: [
                  'Tham gia đánh giá bằng chứng',
                  'Viết báo cáo'
                ]
              },
              {
                title: 'PCI DSS level 2 - VinBigData',
                role: 'Thành viên',
                period: '06/2024 - 07/2024',
                company: 'VinBigData',
                tasks: [
                  'Tham gia đánh giá bằng chứng',
                  'Viết báo cáo'
                ]
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 hover-lift"
              >
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${
                  project.role === 'Leader' 
                    ? 'bg-pink-200 text-pink-700' 
                    : 'bg-purple-200 text-purple-700'
                }`}>
                  {project.role}
                </div>
                
                <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{project.company}</p>
                <p className="text-xs text-gray-500 mb-4">{project.period}</p>
                
                <ul className="space-y-2">
                  {project.tasks.map((task, taskIndex) => (
                    <li key={taskIndex} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="text-pink-500 mt-0.5 flex-shrink-0" size={14} />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 text-center"
          >
            <Heart className="mx-auto mb-4 text-pink-400" size={40} />
            <h3 className="text-2xl font-bold mb-4">Sở thích</h3>
            <p className="text-gray-700 text-lg">
              Du lịch, xem phim, nghe nhạc
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-pink-200">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold">Liên hệ với tôi</h3>
            <div className="flex justify-center gap-6 text-gray-600">
              <a href="mailto:trangninh187@gmail.com" className="hover:text-primary transition-colors">
                <Mail size={24} />
              </a>
              <a href="tel:0942643358" className="hover:text-primary transition-colors">
                <Phone size={24} />
              </a>
            </div>
            <p className="text-gray-500 text-sm">
              © 2026 Ninh Thị Thuỳ Trang. All rights reserved.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}

export default App;
