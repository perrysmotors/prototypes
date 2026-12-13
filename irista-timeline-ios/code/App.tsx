import { Override, motionValue, Data } from "framer"

const data = Data({ contentOffsetY: 0 })

const contentOffsetY = motionValue(0)

export function isScroll(props): Override {
    return {
        contentOffsetY: contentOffsetY,
        variants: { top: { contentOffsetY: -100 } },
        initial: "top",
        animate: { contentOffsetY: -100 },
    }
}

export function ScrollToTop(): Override {
    return {
        onTap: () => contentOffsetY.set(0), // How do I animate this instead?
    }
}

export function Header(): Override {
    return {
        contentOffsetY: contentOffsetY,
    }
}

// export function isHeader(): Override {
//     const height = useTransform(
//         contentOffsetY,
//         [0, -104],
//         [192, 88]
//     ) as RadiusValue
//     return {
//         height: height,
//         // onTap: () => (contentOffsetY = motionValue(2000)),
//     }
// }

// contentOffsetY.onChange(latestValue => {
//     console.log(latestValue)
//     // const velocity = contentOffsetY.getVelocity()
//     // if (velocity > 2000) {
//     //     console.log(velocity)
//     //     data.text = "fast"
//     // } else {
//     //     data.text = "slow"
//     // }
//     // data.isScrollingDown = true
// })
