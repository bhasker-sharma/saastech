<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $services = [
            [
                'id' => 'iot-dashboard',
                'title' => 'IoT Dashboard MVP',
                'icon' => 'Cpu',
                'description' => 'Real-time dashboards with React + MQTT integration',
                'details' => 'Build production-ready IoT dashboards with live data visualization, device management, and analytics. Perfect for smart home, industrial monitoring, and connected device solutions.',
                'tech' => ['React', 'MQTT', 'InfluxDB', 'Grafana', 'Node.js'],
                'deliverable' => '4-6 weeks',
                'features' => ['Real-time data streaming', 'Custom widgets', 'Alert system', 'Multi-device support']
            ],
            [
                'id' => 'custom-software',
                'title' => 'Custom Software Development',
                'icon' => 'Code',
                'description' => 'Full-stack applications with robust APIs',
                'details' => 'End-to-end software development from architecture to deployment. Specializing in scalable web applications, REST/GraphQL APIs, and cloud-native solutions.',
                'tech' => ['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
                'deliverable' => '6-12 weeks',
                'features' => ['Microservices architecture', 'CI/CD pipelines', 'Database optimization', 'Cloud deployment']
            ],
            [
                'id' => 'robotics',
                'title' => 'Robotics Prototypes',
                'icon' => 'Bot',
                'description' => 'ROS2-based robotics solutions with 3D simulation',
                'details' => 'Design and develop robotics prototypes for research and production. From concept to working prototype with full documentation and simulation support.',
                'tech' => ['ROS2', 'Python', 'C++', 'Gazebo', 'Arduino'],
                'deliverable' => '8-12 weeks',
                'features' => ['Motion planning', 'Sensor integration', 'Simulation', 'Hardware integration']
            ],
            [
                'id' => 'pcb-design',
                'title' => 'PCB Design & Manufacturing',
                'icon' => 'CircuitBoard',
                'description' => 'Professional PCB design from schematic to production',
                'details' => 'Complete PCB design services including schematic capture, layout, prototyping, and manufacturing coordination. Support for 2-8 layer boards.',
                'tech' => ['KiCAD', 'Altium', 'Eagle', 'LTSpice'],
                'deliverable' => '3-5 weeks',
                'features' => ['Schematic design', 'Layout optimization', 'DFM analysis', 'Manufacturing support']
            ],
            [
                'id' => 'ai-workflows',
                'title' => 'AI Workflows & Automation',
                'icon' => 'Brain',
                'description' => 'n8n + ML pipelines for business automation',
                'details' => 'Build intelligent automation workflows combining no-code tools with custom ML models. Perfect for data processing, content generation, and decision support systems.',
                'tech' => ['n8n', 'Python', 'TensorFlow', 'OpenAI', 'LangChain'],
                'deliverable' => '4-8 weeks',
                'features' => ['Custom ML models', 'Workflow automation', 'API integrations', 'Data pipelines']
            ],
            [
                'id' => 'rd-collaboration',
                'title' => 'R&D Collaboration',
                'icon' => 'Lightbulb',
                'description' => 'Custom research projects with flexible scoping',
                'details' => 'Partner with us for your research and development needs. We provide dedicated engineering teams for long-term projects and innovation initiatives.',
                'tech' => ['Custom Stack', 'Agile', 'Scrum', 'Documentation'],
                'deliverable' => 'Project-based',
                'features' => ['Dedicated team', 'Regular updates', 'Flexible engagement', 'IP protection']
            ]
        ];

        return response()->json([
            'success' => true,
            'data' => $services
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $services = $this->index()->getData()->data;
        $service = collect($services)->firstWhere('id', $id);

        if (!$service) {
            return response()->json([
                'success' => false,
                'message' => 'Service not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $service
        ]);
    }
}
