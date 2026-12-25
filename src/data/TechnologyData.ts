import TechnologyCategory from "../model/TechnologyCategory";

import swiftui from '../images/technology/app/swiftui.png'

import jpa from '../images/technology/backend/jpa.png'
import spring from '../images/technology/backend/spring.png'
import springCloud from '../images/technology/backend/spring-cloud.png'
import springSecurity from '../images/technology/backend/spring-security.png'

import mysql from '../images/technology/db/mysql.png'
import oracle from '../images/technology/db/oracle-db.png'
import gradle from '../images/technology/devops/gradle.png'

import bootstrap from '../images/technology/frontend/bootstrap.png'
import reactjs from '../images/technology/frontend/reactjs.png'
import redux from '../images/technology/frontend/redux.png'

import java from '../images/technology/language/java.png'
import kotlin from '../images/technology/language/kotlin.png'
import python from '../images/technology/language/python.png'
import typescript from '../images/technology/language/typescript.png'

import swift from '../images/technology/language/swift.png'
import cloudkit from '../images/technology/app/cloudkit.png'
import xcodeCloud from '../images/technology/app/xcodecloud.png'
import coreData from '../images/technology/app/coredata.png'
import swiftData from '../images/technology/app/swiftdata.png'
import swiftCharts from '../images/technology/app/swiftcharts.png'

const TechnologyData = {
    coreData: {
        id: 'coredata',
        name: 'Core Data',
        icon: coreData,
        category: TechnologyCategory.MOBILE,
    },

    xCodeCloud: {
        id: 'xcodecloud',
        name: 'Xcode Cloud',
        icon: xcodeCloud,
        category: TechnologyCategory.MOBILE,
    },

    swiftData: {
        id: 'swiftdata',
        name: 'Swift Data',
        icon: swiftData,
        category: TechnologyCategory.MOBILE,
    },

    swiftChart: {
        id: 'swiftcharts',
        name: 'Swift Charts',
        icon: swiftCharts,
        category: TechnologyCategory.MOBILE,
    },

    swift: {
        id: 'swift',
        name: 'Swift',
        icon: swift,
        category: TechnologyCategory.MOBILE,
    },

    cloudKit: {
        id: 'cloudkit',
        name: 'CloudKit',
        icon: cloudkit,
        category: TechnologyCategory.MOBILE,
    },

    swiftUI: {
        id: 'swiftui',
        name: 'Swift UI',
        icon: swiftui,
        category: TechnologyCategory.MOBILE,
    },

    jpa: {
        id: 'jpa',
        name: 'JPA',
        icon: jpa,
        category: TechnologyCategory.BACKEND,
    },

    spring: {
        id: 'spring',
        name: 'Spring',
        icon: spring,
        category: TechnologyCategory.BACKEND,
    },

    springCloud: {
        id: 'springcloud',
        name: 'Spring Cloud',
        icon: springCloud,
        category: TechnologyCategory.BACKEND,
    },

    springSecurity: {
        id: 'springsecurity',
        name: 'Spring Security',
        icon: springSecurity,
        category: TechnologyCategory.BACKEND,
    },

    mysql: {
        id: 'mysql',
        name: 'MySQL',
        icon: mysql,
        category: TechnologyCategory.BACKEND,
    },

    oracleDb: {
        id: 'oracledb',
        name: 'Oracle DB',
        icon: oracle,
        category: TechnologyCategory.BACKEND,
    },

    gradle: {
        id: 'gradle',
        name: 'Gradle',
        icon: gradle,
        category: TechnologyCategory.DEVOPS,
    },

    bootstrap: {
        id: 'bootstrap',
        name: 'Bootstrap',
        icon: bootstrap,
        category: TechnologyCategory.FRONTEND,
    },

    react: {
        id: 'react',
        name: 'React',
        icon: reactjs,
        category: TechnologyCategory.FRONTEND,
    },

    redux: {
        id: 'redux',
        name: 'Redux',
        icon: redux,
        category: TechnologyCategory.FRONTEND,
    },

    java: {
        id: 'java',
        name: 'Java',
        icon: java,
        category: TechnologyCategory.LANGUAGE,
    },

    kotlin: {
        id: 'kotlin',
        name: 'Kotlin',
        icon: kotlin,
        category: TechnologyCategory.LANGUAGE,
    },

    python: {
        id: 'python',
        name: 'Python',
        icon: python,
        category: TechnologyCategory.LANGUAGE,
    },

    typescript: {
        id: 'typescript',
        name: 'TS',
        icon: typescript,
        category: TechnologyCategory.LANGUAGE,
    }
}

export default TechnologyData